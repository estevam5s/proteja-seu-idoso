import Link from 'next/link'
import { Capa, Socorro } from '@/components/base'
import { Ouvir } from '@/components/vivo'
import { ATAQUES } from '@/lib/ataques'
import { meta } from '@/lib/meta'
export const metadata = meta('Ataques na internet explicados sem palavra difícil', 'Phishing, vírus, trojan, ransomware e outros nomes estranhos, cada um com uma comparação do dia a dia.', '/ataques')
export default function P() { return <><Capa cor="roxo" t="Nomes estranhos, ideias simples" sub="O jornal fala em phishing e ransomware. Aqui cada nome vem com uma comparação do dia a dia." extra={<Ouvir />} />{(['Básico', 'Intermediário', 'Avançado'] as const).map((n, i) => <section key={n} className={`painel ${['', 'areia', 'gelo'][i]}`}><div className="miolo"><h2 style={{ marginBottom: 30 }}>{n}</h2><div className="lista-t">{ATAQUES.filter((a) => a.nivel === n).map((a) => <div key={a.slug}><span className="n w">{a.apelido}</span><div><h3>{a.nome}</h3><p>{a.o}</p></div><Link className="btn claro" href={`/ataques/${a.slug}`} aria-label={`Ler sobre ${a.nome}`}>Ler</Link></div>)}</div></div></section>)}<Socorro /></> }
