import { Capa } from '@/components/base'
import { Ouvir } from '@/components/vivo'
import { TELEFONES } from '@/lib/conteudo'
import { meta } from '@/lib/meta'
export const metadata = meta('Telefones e sites oficiais', 'Polícia, Disque 100, INSS, CVV, Procon, Delegacia Virtual, Celular Seguro e Registrato num lugar só.', '/telefones')
export default function P() { return <><Capa cor="ciano" t="Anote estes. Ignore o que o golpista passar" sub="No celular, toque no número para ligar. O telefone do seu banco está atrás do cartão." extra={<Ouvir />} />{(['Perigo agora', 'Denúncia e apoio', 'Dinheiro e benefício'] as const).map((g, i) => <section key={g} className={`painel ${['', 'areia', 'gelo'][i]}`}><div className="miolo"><h2 style={{ marginBottom: 30 }}>{g}</h2><div className="lista-t">{TELEFONES.filter((t) => t.g === g).map((t) => <div key={t.t}>{t.tel ? <a className="n" href={`tel:${t.tel}`} aria-label={`Ligar para ${t.t}, ${t.n}`}>{t.n}</a> : <span className="n w">{t.n}</span>}<div><h3>{t.t}</h3><p>{t.d}</p><small>{t.h}</small></div>{t.u ? <a className="btn claro" href={t.u}>Abrir o site</a> : <span />}</div>)}</div></div></section>)}</> }
