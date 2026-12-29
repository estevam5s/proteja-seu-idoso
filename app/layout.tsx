import './globals.css'
import type { Metadata, Viewport } from 'next'
import { Rodape } from '@/components/base'
import { Topo } from '@/components/vivo'
import { SITE } from '@/lib/conteudo'
import Abertura from '@/components/abertura'
import ChatSistema from '@/components/chat-sistema'
export const metadata: Metadata = { metadataBase: new URL(SITE.url), title: { default: 'Proteja seu Idoso: guia contra golpes para quem tem mais de 60', template: '%s | Proteja seu Idoso' }, description: SITE.descricao, alternates: { canonical: '/' }, openGraph: { siteName: SITE.nome, locale: 'pt_BR', type: 'website', url: '/' }, twitter: { card: 'summary_large_image' }, formatDetection: { telephone: false } }
export const viewport: Viewport = { themeColor: '#000000' }
export default function Raiz({ children }: { children: React.ReactNode }) {
  const j = { '@context': 'https://schema.org', '@type': 'WebSite', name: SITE.nome, url: SITE.url, description: SITE.descricao, inLanguage: 'pt-BR', publisher: { '@type': 'Organization', name: 'Laboratório de Transformação Digital, Estácio Florianópolis', url: 'https://ltdestacio.com.br' } }
  return (
    <html lang="pt-BR" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: "try{var l=localStorage.getItem('letra');if(l>1&&l<4)document.documentElement.dataset.letra=l}catch(e){}" }} /></head>
      <body><Abertura /><ChatSistema /><script src="/topo.js" defer /><a className="pular" href="#conteudo">Ir para o conteúdo</a><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(j) }} /><div className="folha"><Topo /><main id="conteudo" className="folha" style={{ padding: 0 }}>{children}</main><Rodape /></div></body></html>
  )
}
