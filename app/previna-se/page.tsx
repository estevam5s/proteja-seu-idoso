import { Icone } from '@/components/arte'
import { Capa, Socorro, Titulo } from '@/components/base'
import { Ouvir } from '@/components/vivo'
import { GUIAS, HABITOS } from '@/lib/conteudo'
import { meta } from '@/lib/meta'
export const metadata = meta('Passo a passo para se proteger', 'Seis guias curtos: WhatsApp, INSS, limite do Pix, CPF, celular e senhas.', '/previna-se')
export default function P() { return <><Capa cor="areia" t="Faça um por dia. Em uma semana está pronto" sub="Cada guia leva poucos minutos. Se travar em algum, peça ajuda a alguém de confiança, nunca a quem ligou oferecendo." extra={<><nav className="btns nao-ouvir" aria-label="Guias">{GUIAS.map((g) => <a key={g.id} href={`#${g.id}`}>{g.t}</a>)}</nav><Ouvir /></>} /><section className="painel ciano"><div className="miolo guias">{GUIAS.map((g) => <article className="guia" id={g.id} key={g.id}><h2>{g.t}</h2><p>{g.d}</p><ol>{g.passos.map((x) => <li key={x}><span>{x}</span></li>)}</ol>{g.u && <a href={g.u.u}>{g.u.t}</a>}</article>)}</div></section><section className="painel"><div className="miolo"><Titulo>No dia a dia</Titulo><ul className="azulejos">{HABITOS.map((h) => <li className="azulejo" key={h.t}><Icone n={h.i} /><h3>{h.t}</h3><p>{h.d}</p></li>)}</ul></div></section><Socorro /></> }
