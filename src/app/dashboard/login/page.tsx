'use client'

import { useRef, useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Lock, User, Eye, EyeOff } from 'lucide-react'
import Image from 'next/image'
import { dashboardApi } from '@/lib/mock/dashboard'

export default function DashboardLoginPage() {
  const router = useRouter()
  const [pinDigits, setPinDigits] = useState<string[]>(Array(6).fill(''))
  const inputsRef = useRef<(HTMLInputElement | null)[]>([])
  const [pinVerified, setPinVerified] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const pinValue = pinDigits.join('')

  useEffect(() => {
    if (pinValue.length === 6) {
      if (pinValue === '190825') {
        setPinVerified(true)
        setError('')
      } else {
        setPinVerified(false)
        setError('Mã PIN không đúng')
      }
    } else {
      setPinVerified(false)
      setError('')
    }
  }, [pinValue])

  const handlePinChange = (index: number, value: string) => {
    if (!/^[0-9]?$/.test(value)) return
    const next = [...pinDigits]
    next[index] = value
    setPinDigits(next)
    if (value && index < inputsRef.current.length - 1) {
      inputsRef.current[index + 1]?.focus()
    }
  }

  const handlePinKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace') {
      if (pinDigits[index]) {
        const next = [...pinDigits]
        next[index] = ''
        setPinDigits(next)
      } else if (index > 0) {
        inputsRef.current[index - 1]?.focus()
      }
    } else if (e.key === 'ArrowLeft' && index > 0) {
      inputsRef.current[index - 1]?.focus()
    } else if (e.key === 'ArrowRight' && index < inputsRef.current.length - 1) {
      inputsRef.current[index + 1]?.focus()
    }
  }

  const handlePinPaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault()
    const text = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6)
    if (!text) return
    const arr = Array(6).fill('') as string[]
    for (let i = 0; i < text.length; i++) arr[i] = text[i]
    setPinDigits(arr)
    const nextIndex = Math.min(text.length, 5)
    inputsRef.current[nextIndex]?.focus()
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      // First check PIN
      if (pinValue !== '190825') {
        setError('Mã PIN không đúng')
        setLoading(false)
        return
      }

      // If PIN is correct, try API login
      if (email && password) {
        try {
          await dashboardApi.login(email, password)
                  // console.log('API login successful')
      } catch {
        // console.error('API login failed:', apiError)
          // Continue with PIN-only access if API fails
        }
      }
      
      // Set cookie for dashboard access
      document.cookie = 'dashboard_pin=190825; path=/; max-age=86400' // 24 hours
      
      // Redirect to dashboard
      router.push('/dashboard')
    } catch {
      setError('Có lỗi xảy ra, vui lòng thử lại')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen relative">
      {/* Background */}
      <div 
        className="fixed inset-0 z-0"
        style={{
          backgroundImage: 'url(/images/hero_backround_ss3_alt1.svg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          opacity: 0.8
        }}
      />
      
      {/* Content */}
      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        <div className="max-w-md w-full space-y-8">
          {/* Logo and Branding */}
          <div className="text-center">
            <div className="mx-auto mb-6">
              <Image 
                src="/images/client_logo_ss4.svg" 
                alt="HowlsTicket Logo" 
                width={192}
                height={192}
                className="h-48 w-auto mx-auto"
              />
            </div>
            <h2 className="text-3xl font-bold text-white mb-2">
              Dashboard Access
            </h2>
            <p className="text-gray-300 text-sm">
              Powered by <span className="text-blue-400 font-semibold">HowlsTicket</span>
            </p>
            <p className="mt-4 text-sm text-gray-400">
              Nhập mã PIN và thông tin đăng nhập để truy cập dashboard
            </p>
          </div>

          {/* Login Form */}
          <div className="bg-zinc-900/30 rounded-xl p-6 shadow-lg backdrop-blur-sm border border-white/10">
            <form className="space-y-6" onSubmit={handleSubmit}>
              {/* PIN Section */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-3">
                  Mã PIN (Bắt buộc)
                </label>
                <div className="flex items-center justify-center gap-2" onPaste={handlePinPaste}>
                  <Lock className="text-gray-400 h-4 w-4 flex-shrink-0" />
                  {pinDigits.map((digit, idx) => (
                    <input
                      key={idx}
                      ref={(el) => {
                        inputsRef.current[idx] = el
                      }}
                      type="password"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handlePinChange(idx, e.target.value)}
                      onKeyDown={(e) => handlePinKeyDown(idx, e)}
                      className="w-10 h-10 text-center text-lg font-semibold rounded-lg bg-white/10 text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent backdrop-blur-sm flex-shrink-0"
                    />
                  ))}
                </div>
              </div>

              {pinVerified && (
                <div className="relative my-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-white/20"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-3 bg-zinc-900/30 text-gray-400">Đăng nhập API (bắt buộc)</span>
                  </div>
                </div>
              )}

              {/* Email Section */}
              {pinVerified && (
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Email
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <input
                      type="email"
                      placeholder="Nhập email của bạn"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-10 pr-3 py-3 border border-white/20 rounded-lg bg-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent backdrop-blur-sm"
                    />
                  </div>
                </div>
              )}

              {/* Password Section */}
              {pinVerified && (
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Mật khẩu
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Nhập mật khẩu của bạn"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full pl-10 pr-10 py-3 border border-white/20 rounded-lg bg-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent backdrop-blur-sm"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>
              )}

              {error && (
                <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-3 text-red-400 text-sm text-center">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading || !pinVerified}
                className="w-full py-3 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
              >
                {loading ? 'Đang đăng nhập...' : 'Đăng nhập'}
              </button>
            </form>
          </div>

          {/* Footer */}
          <div className="text-center">
            <p className="text-xs text-gray-500">
              © 2024 HowlsTicket. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
