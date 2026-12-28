import Link from 'next/link'
import { Capa } from '@/components/base'
import { LEGAL } from '@/lib/legal'
import { meta } from '@/lib/meta'
export const metadata = meta('Documentos', 'Privacidade, termos, cookies, LGPD, segurança, acessibilidade, fontes, direitos autorais e disponibilidade.', '/legal')
export default function P() { return <><Capa cor="gelo" t="Documentos em linguagem simples" sub="Nenhum deles esconde nada em letra miúda." /><section className="painel"><div className="miolo lista-t">{LEGAL.map((l) => <div key={l.slug}><h2 className="n w">{l.titulo}</h2><p>{l.resumo}</p><Link className="btn claro" href={`/legal/${l.slug}`} aria-label={`Ler ${l.titulo}`}>Ler</Link></div>)}</div></section></> }
