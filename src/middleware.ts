import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
  const userAgent = request.headers.get('user-agent') || ''

  // ✅ Allow bots to bypass auth logic
  if (
    userAgent.includes('facebookexternalhit') ||
    userAgent.includes('Facebot') ||
    userAgent.includes('Instagram')
  ) {
    return NextResponse.next()
  }

  // Check for dashboard routes
  if (request.nextUrl.pathname.startsWith('/dashboard')) {
    if (request.nextUrl.pathname === '/dashboard/login') {
      return NextResponse.next()
    }

    // Check for PIN authentication
    const pin = request.cookies.get('dashboard_pin')?.value
    
    if (pin !== '190825') {
      // Redirect to dashboard login if PIN is not valid
      return NextResponse.redirect(new URL('/dashboard/login', request.url))
    }
  }

  let supabaseResponse = NextResponse.next({
    request,
  })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
          supabaseResponse = NextResponse.next({
            request,
          })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user && request.nextUrl.pathname.startsWith('/checkout')) {
    const redirectUrl = new URL('/auth/login', request.url)
    redirectUrl.searchParams.set('redirectTo', request.nextUrl.pathname)

    const tickets = request.nextUrl.searchParams.get('tickets')
    if (tickets) {
      redirectUrl.searchParams.set('tickets', tickets)
    }

    return NextResponse.redirect(redirectUrl)
  }

  return supabaseResponse
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
