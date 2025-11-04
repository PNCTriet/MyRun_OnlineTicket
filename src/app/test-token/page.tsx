'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase';

export default function TestToken() {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const supabase = createClient();

    const getSession = async () => {
      try {
        const { data: { session }, error } = await supabase.auth.getSession();
        
        if (error) {
          console.error('Error getting session:', error);
          setLoading(false);
          return;
        }

        if (session) {
          setToken(session.access_token);
          setUser(session.user);
        }
        
        setLoading(false);
      } catch (error) {
        console.error('Error in getSession:', error);
        setLoading(false);
      }
    };

    getSession();
  }, []);

  const copyToken = () => {
    if (token) {
      navigator.clipboard.writeText(token);
      alert('Token đã được copy vào clipboard!');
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
        <h1 className="text-3xl font-bold mb-8">Test Access Token</h1>
        
        {!token ? (
          <div className="bg-red-900/30 border border-red-500/30 rounded-lg p-6">
            <h2 className="text-xl font-bold text-red-400 mb-4">Chưa đăng nhập</h2>
            <p className="text-red-300">Không tìm thấy access token. Vui lòng đăng nhập trước.</p>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="bg-green-900/30 border border-green-500/30 rounded-lg p-6">
              <h2 className="text-xl font-bold text-green-400 mb-4">Đã đăng nhập</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-green-300 mb-2">User Email:</label>
                  <p className="text-green-100 font-mono">{user?.email}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-green-300 mb-2">User ID:</label>
                  <p className="text-green-100 font-mono">{user?.id}</p>
                </div>
              </div>
            </div>

            <div className="bg-blue-900/30 border border-blue-500/30 rounded-lg p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-blue-400">Access Token</h2>
                <button
                  onClick={copyToken}
                  className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
                >
                  Copy Token
                </button>
              </div>
              <div className="bg-gray-800 rounded p-4 overflow-x-auto">
                <p className="text-blue-100 font-mono text-sm break-all">{token}</p>
              </div>
            </div>

            <div className="bg-yellow-900/30 border border-yellow-500/30 rounded-lg p-6">
              <h2 className="text-xl font-bold text-yellow-400 mb-4">Test Inject URL</h2>
              <p className="text-yellow-300 mb-4">
                Sử dụng URL này để test inject token trên domain khác:
              </p>
              <div className="bg-gray-800 rounded p-4 overflow-x-auto">
                <p className="text-yellow-100 font-mono text-sm break-all">
                  {typeof window !== 'undefined' ? `${window.location.origin}/inject?token=${token}` : ''}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
} 