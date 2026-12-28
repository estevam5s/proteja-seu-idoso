import { Capa } from '@/components/base'
import { GLOSSARIO } from '@/lib/conteudo'
import { meta } from '@/lib/meta'
export const metadata = meta('Palavras difíceis explicadas', 'O que é link, print, spoofing, MED, QR Code e outras palavras que aparecem quando se fala de golpe.', '/glossario')
export default function P() { return <><Capa cor="areia" t="O que essa palavra quer dizer?" sub="Em ordem alfabética, com uma frase para cada." /><section className="painel"><dl className="miolo glos">{GLOSSARIO.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl></section></> }
