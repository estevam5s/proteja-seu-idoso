import { notFound } from 'next/navigation'
import { Capa, Socorro } from '@/components/base'
import { Ouvir } from '@/components/vivo'
import { ATAQUES, ataque } from '@/lib/ataques'
import { meta } from '@/lib/meta'
type P = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export const generateStaticParams = () => ATAQUES.map(({ slug }) => ({ slug }))
export async function generateMetadata({ params }: P) { const a = ataque((await params).slug)!; return meta(`O que é ${a.nome}`, a.o, `/ataques/${a.slug}`) }
export default async function Pagina({ params }: P) {
  const a = ataque((await params).slug); if (!a) notFound()
  return <><Capa cor="roxo" trilha={['/ataques', 'Voltar para os ataques']} t={a.nome} sub={a.o} extra={<Ouvir />} /><section className="painel fala"><p>É como:</p><q>{a.imagine}</q></section><div className="metade"><section className="painel areia"><h2>O que tem a ver com você</h2><p className="lead">{a.afeta}</p></section><section className="painel lima"><h2>Como se proteger</h2><ul className="risca">{a.proteja.map((x) => <li key={x}>{x}</li>)}</ul></section></div><Socorro /></>
}
