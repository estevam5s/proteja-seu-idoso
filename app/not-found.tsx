import Link from 'next/link'
import { Capa } from '@/components/base'
export default function P() { return <Capa cor="areia" t="Esta página não existe" sub="O endereço pode ter mudado. Nada de errado aconteceu com o seu aparelho." extra={<div className="btns"><Link className="btn" href="/">Ir para o início</Link><Link className="btn claro" href="/telefones">Preciso de um telefone</Link></div>} /> }
