import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Simple in-memory rate limiting store
// In production, use Redis or a database
const rateLimitMap = new Map<string, { count: number; resetTime: number }>()

// Rate limit configuration
const RATE_LIMIT_WINDOW = 60 * 1000 // 1 minute in milliseconds
const MAX_REQUESTS = 10 // Maximum requests per window

/**
 * Rate limiting middleware for API routes
 */
function rateLimit(identifier: string): { success: boolean; remaining: number } {
  const now = Date.now()
  const userLimit = rateLimitMap.get(identifier)
  
  // If no record exists or the window has reset
  if (!userLimit || now > userLimit.resetTime) {
    rateLimitMap.set(identifier, {
      count: 1,
      resetTime: now + RATE_LIMIT_WINDOW,
    })
    return { success: true, remaining: MAX_REQUESTS - 1 }
  }
  
  // If limit exceeded
  if (userLimit.count >= MAX_REQUESTS) {
    return { success: false, remaining: 0 }
  }
  
  // Increment counter
  userLimit.count++
  return { success: true, remaining: MAX_REQUESTS - userLimit.count }
}

export function middleware(request: NextRequest) {
  // Only apply rate limiting to API routes
  if (request.nextUrl.pathname.startsWith('/api/chat')) {
    // Get identifier (IP address or session)
    const identifier = request.headers.get('x-forwarded-for') ?? 
                      request.headers.get('x-real-ip') ?? 
                      'anonymous'
    
    // Check rate limit
    const { success, remaining } = rateLimit(identifier)
    
    if (!success) {
      return NextResponse.json(
        {
          error: 'Too many requests. Please try again later.',
          retryAfter: RATE_LIMIT_WINDOW / 1000, // in seconds
        },
        {
          status: 429,
          headers: {
            'Retry-After': String(RATE_LIMIT_WINDOW / 1000),
            'X-RateLimit-Limit': String(MAX_REQUESTS),
            'X-RateLimit-Remaining': '0',
          },
        }
      )
    }
    
    // Add rate limit headers to successful responses
    const response = NextResponse.next()
    response.headers.set('X-RateLimit-Limit', String(MAX_REQUESTS))
    response.headers.set('X-RateLimit-Remaining', String(remaining))
    
    return response
  }
  
  // For non-API routes, continue without rate limiting
  return NextResponse.next()
}

// Configure which routes to run middleware on
export const config = {
  matcher: [
    '/api/chat/:path*',
    // Add other API routes that need rate limiting
  ],
}
