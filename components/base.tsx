import Link from 'next/link'
import type { ReactNode } from 'react'
import { LEGAL } from '@/lib/legal'
import { Brilho, Marca } from './arte'

export const Titulo = ({ children, sub }: { children: ReactNode; sub?: string }) => <div className="titulo centro surge"><Brilho /><Brilho /><h2>{children}</h2>{sub && <p className="lead">{sub}</p>}</div>
export function Capa({ cor, t, sub, lado, extra, trilha }: { cor: string; t: string; sub: string; lado?: ReactNode; extra?: ReactNode; trilha?: [string, string] }) {
  const b = <>{trilha && <nav className="trilha nao-ouvir" aria-label="Você está em"><Link href={trilha[0]}>{trilha[1]}</Link></nav>}<h1>{t}</h1><p className="lead">{sub}</p>{extra}</>
  return <section className={`painel capa ${cor}${lado ? ' com' : ''}`}><div className="miolo">{lado ? <><div>{b}</div><div>{lado}</div></> : b}</div></section>
}
export const Socorro = () => (
  <section className="painel verde fim nao-imprime"><div className="selo"><Marca /></div><h2>Caiu num golpe? A culpa não é sua</h2><p className="lead">O tempo conta. Ligue para o banco agora e siga a lista, um passo de cada vez.</p><Link className="btn preto" href="/cai-num-golpe" style={{ '--sombra': '#4fc662' } as React.CSSProperties}>Ver o que fazer</Link></section>
)
export function Rodape() {
  const g: [string, [string, string][]][] = [
    ['Aprenda', [['/golpes', 'Golpes comuns'], ['/ataques', 'Ataques na internet'], ['/previna-se', 'Passo a passo'], ['/teste', 'Teste rápido'], ['/glossario', 'Palavras difíceis']]],
    ['Resolva', [['/cai-num-golpe', 'Caí num golpe'], ['/telefones', 'Telefones'], ['/direitos', 'Seus direitos'], ['/familia', 'Para a família'], ['/cartaz', 'Cartaz para a geladeira'], ['/sobre', 'O projeto']]],
    ['Documentos', LEGAL.map((l) => [`/legal/${l.slug}`, l.titulo])],
  ]
  return (
    <footer className="rodape"><div className="cols"><div><Link href="/" className="marca"><Marca /><span>Proteja seu Idoso</span></Link><p style={{ marginTop: 16 }}>Projeto de extensão do Laboratório de Transformação Digital da Estácio Florianópolis. Gratuito, sem cadastro e sem propaganda.</p><p className="urg"><a href="tel:190">Polícia 190</a><a href="tel:100">Disque 100</a><a href="tel:135">INSS 135</a></p></div>{g.map(([t, l]) => <nav key={t} aria-label={t}><h3>{t}</h3><ul>{l.map(([h, x]) => <li key={h}><Link href={h}>{x}</Link></li>)}</ul></nav>)}</div><div className="pe"><span>Revisado em 27 de dezembro de 2026</span><a href="https://ltdestacio.com.br">ltdestacio.com.br</a></div></footer>
  )
}
