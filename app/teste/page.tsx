import { Capa, Socorro } from '@/components/base'
import { Quiz } from '@/components/vivo'
import { meta } from '@/lib/meta'
export const metadata = meta('Teste: é golpe ou não é?', 'Oito situações do dia a dia para treinar o olho. Nenhuma resposta é guardada.', '/teste')
export default function P() { return <><Capa cor="lima" t="É golpe ou não é?" sub="São oito situações. Nem todas são golpe. Suas respostas não são guardadas nem enviadas a ninguém." /><section className="painel ciano"><Quiz /></section><Socorro /></> }
