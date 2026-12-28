import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Capa } from '@/components/base'
import { LEGAL } from '@/lib/legal'
import { meta } from '@/lib/meta'
type P = { params: Promise<{ doc: string }> }
export const dynamicParams = false
export const generateStaticParams = () => LEGAL.map((l) => ({ doc: l.slug }))
export async function generateMetadata({ params }: P) { const s = (await params).doc; const d = LEGAL.find((l) => l.slug === s)!; return meta(d.titulo, d.resumo, `/legal/${s}`) }
export default async function Pagina({ params }: P) {
  const s = (await params).doc; const d = LEGAL.find((l) => l.slug === s); if (!d) notFound()
  return <><Capa cor="gelo" trilha={['/legal', 'Todos os documentos']} t={d.titulo} sub={d.resumo} /><section className="painel"><div className="miolo docs"><nav aria-label="Documentos">{LEGAL.map((l) => <Link key={l.slug} href={`/legal/${l.slug}`} aria-current={l.slug === s ? 'page' : undefined}>{l.titulo}</Link>)}</nav><div className="doc">{d.secoes.map(([t, ps]) => <div key={t} style={{ display: 'grid', gap: 12 }}><h2>{t}</h2>{ps.map((p) => <p key={p}>{p}</p>)}</div>)}<p><small>Atualizado em 27 de dezembro de 2026.</small></p></div></div></section></>
}
