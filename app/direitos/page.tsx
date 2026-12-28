import { Capa, Socorro } from '@/components/base'
import { Ouvir } from '@/components/vivo'
import { DIREITOS } from '@/lib/conteudo'
import { meta } from '@/lib/meta'
export const metadata = meta('O que a lei diz sobre golpes contra idosos', 'Penas para estelionato, conta laranja, desconto no benefício e abuso financeiro, com link para o texto da lei.', '/direitos')
export default function P() { return <><Capa cor="roxo" t="A lei está do seu lado" sub="Resumo em linguagem simples, com o link do texto oficial. Conferido em 27 de dezembro de 2026. Para o seu caso, procure a Defensoria Pública ou um advogado." extra={<Ouvir />} /><section className="painel"><div className="miolo leis">{DIREITOS.map((d) => <article className="lei" key={d.lei}><small>{d.lei}</small><h3>{d.t}</h3><p>{d.d}</p><a href={d.f} aria-label={`Ler no Planalto: ${d.lei}`}>Ler no Planalto</a></article>)}</div></section><Socorro /></> }
