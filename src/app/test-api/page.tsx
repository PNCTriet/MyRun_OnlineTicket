'use client';

import { useEffect, useState } from 'react';

interface TokenResponse {
  access_token: string;
  user: {
    id: string;
    email: string;
    user_metadata: any;
  };
  expires_at: number;
}

export default function TestAPI() {
  const [tokenData, setTokenData] = useState<TokenResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchToken = async () => {
      try {
        const response = await fetch('/api/get-token');
        const data = await response.json();

        if (!response.ok) {
          setError(data.error || 'Failed to fetch token');
          setLoading(false);
          return;
        }

        setTokenData(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching token:', error);
        setError('Network error');
        setLoading(false);
      }
    };

    fetchToken();
  }, []);

  const copyToken = () => {
    if (tokenData?.access_token) {
      navigator.clipboard.writeText(tokenData.access_token);
      alert('Token đã được copy vào clipboard!');
    }
  };

  const copyInjectUrl = () => {
    if (tokenData?.access_token) {
      const injectUrl = `${window.location.origin}/inject?token=${tokenData.access_token}`;
      navigator.clipboard.writeText(injectUrl);
      alert('Inject URL đã được copy vào clipboard!');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-white"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Test API Token</h1>
        
        {error ? (
          <div className="bg-red-900/30 border border-red-500/30 rounded-lg p-6">
            <h2 className="text-xl font-bold text-red-400 mb-4">Lỗi</h2>
            <p className="text-red-300">{error}</p>
          </div>
        ) : tokenData ? (
          <div className="space-y-6">
            <div className="bg-green-900/30 border border-green-500/30 rounded-lg p-6">
              <h2 className="text-xl font-bold text-green-400 mb-4">Thông tin User</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-green-300 mb-2">User ID:</label>
                  <p className="text-green-100 font-mono">{tokenData.user.id}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-green-300 mb-2">Email:</label>
                  <p className="text-green-100 font-mono">{tokenData.user.email}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-green-300 mb-2">Expires At:</label>
                  <p className="text-green-100 font-mono">
                    {new Date(tokenData.expires_at * 1000).toLocaleString()}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-blue-900/30 border border-blue-500/30 rounded-lg p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-blue-400">Access Token (API)</h2>
                <button
                  onClick={copyToken}
                  className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
                >
                  Copy Token
                </button>
              </div>
              <div className="bg-gray-800 rounded p-4 overflow-x-auto">
                <p className="text-blue-100 font-mono text-sm break-all">{tokenData.access_token}</p>
              </div>
            </div>

            <div className="bg-yellow-900/30 border border-yellow-500/30 rounded-lg p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-yellow-400">Inject URL</h2>
                <button
                  onClick={copyInjectUrl}
                  className="px-4 py-2 bg-yellow-600 text-white rounded hover:bg-yellow-700 transition-colors"
                >
                  Copy URL
                </button>
              </div>
              <div className="bg-gray-800 rounded p-4 overflow-x-auto">
                <p className="text-yellow-100 font-mono text-sm break-all">
                  {`${window.location.origin}/inject?token=${tokenData.access_token}`}
                </p>
              </div>
            </div>

            <div className="bg-purple-900/30 border border-purple-500/30 rounded-lg p-6">
              <h2 className="text-xl font-bold text-purple-400 mb-4">Hướng dẫn sử dụng</h2>
              <div className="space-y-2 text-purple-300">
                <p>1. Copy access token từ trên</p>
                <p>2. Truy cập domain khác (quyech.com)</p>
                <p>3. Sử dụng URL: <code className="bg-gray-800 px-2 py-1 rounded">/inject?token=YOUR_TOKEN</code></p>
                <p>4. Hoặc sử dụng API: <code className="bg-gray-800 px-2 py-1 rounded">/api/get-token</code></p>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-red-900/30 border border-red-500/30 rounded-lg p-6">
            <h2 className="text-xl font-bold text-red-400 mb-4">Không có dữ liệu</h2>
            <p className="text-red-300">Không thể lấy thông tin token từ API.</p>
          </div>
        )}
      </div>
    </div>
  );
} 