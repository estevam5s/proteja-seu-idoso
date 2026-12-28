import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Tela } from '@/components/arte'
import { Capa, Socorro } from '@/components/base'
import { Ouvir } from '@/components/vivo'
import { GOLPES, golpe } from '@/lib/golpes'
import { meta } from '@/lib/meta'
type P = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export const generateStaticParams = () => GOLPES.map(({ slug }) => ({ slug }))
export async function generateMetadata({ params }: P) { const g = golpe((await params).slug)!; return meta(`${g.nome}: como funciona e como evitar`, g.resumo, `/golpes/${g.slug}`) }
export default async function Pagina({ params }: P) {
  const g = golpe((await params).slug); if (!g) notFound()
  const i = GOLPES.indexOf(g); const outros = [1, 2, 3].map((n) => GOLPES[(i + n) % GOLPES.length])
  return (
    <>
      <Capa cor="ciano" trilha={['/golpes', 'Voltar para os golpes']} t={g.nome} sub={g.resumo} extra={<Ouvir />} lado={<Tela t={g.tela} />} />
      <section className="painel"><div className="miolo"><h2 style={{ marginBottom: 34 }}>Como acontece</h2><ol className="passos">{g.como.map((x) => <li key={x}><p className="lead">{x}</p></li>)}</ol></div></section>
      <div className="metade"><section className="painel areia"><h2>Sinais de golpe</h2><ul className="risca x">{g.sinais.map((x) => <li key={x}>{x}</li>)}</ul></section><section className="painel lima"><h2>O que fazer</h2><ul className="risca">{g.faca.map((x) => <li key={x}>{x}</li>)}</ul></section></div>
      <section className="painel roxo fala"><p>Decore e responda assim:</p><q>{g.frase}</q></section>
      <section className="painel"><div className="miolo dupla"><div className="txt"><h2>Se já aconteceu</h2><Link className="btn" href="/cai-num-golpe">Lista completa</Link></div><ul className="risca">{g.caiu.map((x) => <li key={x}>{x}</li>)}</ul></div></section>
      <section className="painel gelo nao-ouvir"><div className="miolo"><h2 style={{ marginBottom: 34 }}>Leia também</h2><div className="grade">{outros.map((o) => <Link key={o.slug} href={`/golpes/${o.slug}`} className="carta"><span className="mold"><Tela t={o.tela} /></span><h3>{o.nome}</h3></Link>)}</div></div></section>
      <Socorro />
    </>
  )
}
