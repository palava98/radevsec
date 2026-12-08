import { onRequestGet as getContact, onRequestPost as postContact } from './functions/api/contact'
import { onRequestGet as getApplication, onRequestPost as postApplication } from './functions/api/apply'

type WorkerEnv = {
  ASSETS: { fetch(request: Request): Promise<Response> }
  [key: string]: unknown
}

function addSecurityHeaders(response: Response): Response {
  const headers = new Headers(response.headers)
  headers.set('X-Content-Type-Options', 'nosniff')
  headers.set('X-Frame-Options', 'DENY')
  headers.set('Referrer-Policy', 'strict-origin-when-cross-origin')
  headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=()')
  headers.set('Cross-Origin-Opener-Policy', 'same-origin')
  headers.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains; preload')
  headers.set(
    'Content-Security-Policy',
    "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; form-action 'self'; frame-ancestors 'none'; base-uri 'self'; object-src 'none'; upgrade-insecure-requests",
  )
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers })
}

export default {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    const url = new URL(request.url)

    if (url.pathname === '/api/contact') {
      const context = { request, env }
      return addSecurityHeaders(request.method === 'GET' ? getContact(context) : postContact(context))
    }

    if (url.pathname === '/api/apply') {
      const context = { request, env }
      return addSecurityHeaders(request.method === 'GET' ? getApplication(context) : postApplication(context))
    }

    return addSecurityHeaders(await env.ASSETS.fetch(request))
  },
}
