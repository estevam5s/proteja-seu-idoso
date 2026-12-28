import { SITE } from '@/lib/conteudo'
export default function robots() { return { rules: { userAgent: '*', allow: '/' }, sitemap: `${SITE.url}/sitemap.xml` } }
