'use client';

import Link from 'next/link';

export default function TestIndex() {
  const testPages = [
    {
      title: 'Test Access Token (Client)',
      description: 'Lấy access token từ client-side session',
      url: '/test-token',
      color: 'bg-blue-600 hover:bg-blue-700'
    },
    {
      title: 'Test API Token',
      description: 'Lấy access token từ server-side API',
      url: '/test-api',
      color: 'bg-green-600 hover:bg-green-700'
    },
    {
      title: 'Inject Token',
      description: 'Trang để inject access token từ domain khác',
      url: '/inject',
      color: 'bg-purple-600 hover:bg-purple-700'
    },
    {
      title: 'API Get Token',
      description: 'API endpoint để lấy access token',
      url: '/api/get-token',
      color: 'bg-yellow-600 hover:bg-yellow-700'
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">Cross-Domain Authentication Test</h1>
        <p className="text-xl text-gray-300 mb-8">
          Các trang test để thử nghiệm authentication giữa các domain khác nhau
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testPages.map((page, index) => (
            <Link
              key={index}
              href={page.url}
              className={`${page.color} text-white p-6 rounded-lg transition-colors duration-200 hover:scale-105`}
            >
              <h2 className="text-xl font-bold mb-2">{page.title}</h2>
              <p className="text-white/80">{page.description}</p>
            </Link>
          ))}
        </div>

        <div className="mt-12 bg-gray-900/50 border border-gray-700 rounded-lg p-6">
          <h2 className="text-2xl font-bold mb-4">Hướng dẫn sử dụng</h2>
          <div className="space-y-4 text-gray-300">
            <div>
              <h3 className="font-bold text-white">1. Lấy Access Token</h3>
              <p>Đăng nhập vào hệ thống, sau đó truy cập:</p>
              <ul className="list-disc list-inside ml-4 mt-2">
                <li><code className="bg-gray-800 px-2 py-1 rounded">/test-token</code> - Lấy token từ client</li>
                <li><code className="bg-gray-800 px-2 py-1 rounded">/test-api</code> - Lấy token từ API</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-bold text-white">2. Test Cross-Domain</h3>
              <p>Sử dụng access token để đăng nhập trên domain khác:</p>
              <ul className="list-disc list-inside ml-4 mt-2">
                <li>Truy cập: <code className="bg-gray-800 px-2 py-1 rounded">/inject?token=YOUR_TOKEN</code></li>
                <li>Hoặc sử dụng API: <code className="bg-gray-800 px-2 py-1 rounded">/api/get-token</code></li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-white">3. Flow Test</h3>
              <ol className="list-decimal list-inside ml-4 mt-2">
                <li>Đăng nhập trên otcayxe.com</li>
                <li>Copy access token từ test page</li>
                <li>Truy cập quyech.com/inject?token=YOUR_TOKEN</li>
                <li>Kiểm tra xem đã đăng nhập thành công chưa</li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 