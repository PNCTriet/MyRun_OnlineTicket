'use client';

import { useEffect, useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { createClient } from '@/lib/supabase';

function InjectContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [message, setMessage] = useState('Đang xử lý access token...');

  useEffect(() => {
    if (!searchParams) return;
    
    // Params from Gateway
    const token = searchParams.get('token');
    const refreshToken = searchParams.get('refresh_token') || '';
    const postLoginRedirect = searchParams.get('post_login_redirect') || '/';
    const tickets = searchParams.get('tickets') || '';

    if (!token) {
      setStatus('error');
      setMessage('Không tìm thấy access token');
      // Điều hướng đến trang báo lỗi chuẩn
      router.replace('/auth/auth-code-error');
      return;
    }

    const supabase = createClient();

    const setSession = async () => {
      try {
        const { data, error } = await supabase.auth.setSession({
          access_token: token,
          refresh_token: refreshToken,
        });

        if (error) {
          console.error('Error setting session:', error);
          setStatus('error');
          setMessage(`Lỗi đăng nhập: ${error.message}`);
          router.replace('/auth/auth-code-error');
          return;
        }

        if (data.session) {
          setStatus('success');
          setMessage('Đăng nhập thành công! Đang chuyển hướng...');
          
          // Redirect after a short delay
          setTimeout(() => {
            // Build safe local redirect URL
            let targetPath = '/';
            try {
              // Chỉ chấp nhận path nội bộ, không nhận URL tuyệt đối
              targetPath = postLoginRedirect.startsWith('/') ? postLoginRedirect : '/';
            } catch {
              targetPath = '/';
            }

            const url = new URL(window.location.origin + targetPath);
            if (tickets && !url.searchParams.get('tickets')) {
              url.searchParams.set('tickets', tickets);
            }
            router.replace(url.pathname + url.search + url.hash);
          }, 1500);
        } else {
          setStatus('error');
          setMessage('Không thể tạo session từ access token');
          router.replace('/auth/auth-code-error');
        }
      } catch (error) {
        console.error('Error in setSession:', error);
        setStatus('error');
        setMessage('Lỗi không xác định khi đăng nhập');
        router.replace('/auth/auth-code-error');
      }
    };

    setSession();
  }, [searchParams, router]);

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center">
      <div className="text-center space-y-4">
        <div className="w-16 h-16 mx-auto">
          {status === 'loading' && (
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-white"></div>
          )}
          {status === 'success' && (
            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
              </svg>
            </div>
          )}
          {status === 'error' && (
            <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </div>
          )}
        </div>
        <h1 className="text-2xl font-bold">Inject Access Token</h1>
        <p className="text-lg">{message}</p>
        
        {status === 'error' && (
          <button
            onClick={() => router.replace('/')}
            className="mt-4 px-6 py-2 bg-[#2A6FB0] text-white rounded-lg hover:bg-[#b33800] transition-colors"
          >
            Về trang chủ
          </button>
        )}
      </div>
    </div>
  );
}

export default function Inject() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-white"></div>
      </div>
    }>
      <InjectContent />
    </Suspense>
  );
} 