import type { NextConfig } from 'next'
const csp = ["default-src 'self'", "script-src 'self' 'unsafe-inline' https://sistemas.estevamsouza.com.br", "style-src 'self' 'unsafe-inline'", "img-src 'self' data: https://sistemas.estevamsouza.com.br", "font-src 'self'", "connect-src 'self' https://sistemas.estevamsouza.com.br", "frame-ancestors 'none'", "base-uri 'self'", "form-action 'self'", "object-src 'none'"].join('; ')
export default {
  poweredByHeader: false,
  headers: async () => [{ source: '/:p*', headers: [['Content-Security-Policy', csp], ['Strict-Transport-Security', 'max-age=63072000; includeSubDomains'], ['X-Content-Type-Options', 'nosniff'], ['X-Frame-Options', 'DENY'], ['Referrer-Policy', 'strict-origin-when-cross-origin'], ['Permissions-Policy', 'camera=(), microphone=(), geolocation=()']].map(([key, value]) => ({ key, value })) }],
  redirects: async () => [['/index.html', '/'], ['/src/pages/:p*', '/golpes'], ['/contato', '/sobre'], ['/blog', '/golpes'], ['/planos', '/']].map(([source, destination]) => ({ source, destination, permanent: true })),
} satisfies NextConfig
