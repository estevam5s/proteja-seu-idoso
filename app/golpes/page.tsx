import { Capa, Socorro } from '@/components/base'
import { Galeria, Ouvir } from '@/components/vivo'
import { GOLPES } from '@/lib/golpes'
import { meta } from '@/lib/meta'
export const metadata = meta('Golpes mais comuns contra idosos', 'Dezesseis golpes explicados: como chegam, os sinais, o que responder e o que fazer se você caiu.', '/golpes')
export default function P() { return <><Capa cor="ciano" t="Conheça o golpe antes que ele ligue" sub={`São ${GOLPES.length} histórias. Mudam os nomes, mas quase todas juntam três coisas: susto, pressa e segredo.`} extra={<Ouvir />} /><section className="painel areia"><div className="miolo"><Galeria /></div></section><Socorro /></> }
