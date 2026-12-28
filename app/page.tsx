import Link from 'next/link'
import { Brilho, Icone, Tela } from '@/components/arte'
import { Socorro, Titulo } from '@/components/base'
import { Compara, Galeria, Ouvir } from '@/components/vivo'
import { FRASES, HABITOS, NUMEROS, PERGUNTAS } from '@/lib/conteudo'
import { GOLPES } from '@/lib/golpes'

const A = GOLPES.slice(0, 5), B = GOLPES.slice(5, 10)
export default function Inicio() {
  return (
    <>
      <section className="painel ciano heroi"><div className="miolo">
        <div className="heroi-t"><Brilho /><h1>Golpista tem pressa. Você não precisa ter.</h1><p className="lead">Veja como os golpes chegam, o que responder e para quem ligar. Escrito com letra grande e sem palavra difícil, para quem tem mais de 60 anos e para a família.</p><div className="btns"><Link className="btn" href="/golpes">Ver os golpes</Link><Link className="btn preto" href="/cai-num-golpe" style={{ '--sombra': '#3cf0f2' } as React.CSSProperties}>Caí num golpe</Link></div><Ouvir /></div>
        <div className="colunas" aria-hidden="true">{[A, B].map((c, i) => <div className="coluna" key={i}>{[...c, ...c].map((g, k) => <Tela key={k} t={g.tela} mini />)}</div>)}</div>
      </div></section>

      <div className="trio">{[['telefone', '/telefones', 'fone', 'Telefones que ajudam'], ['passo', '/previna-se', 'cadeado', 'Seis guias para se proteger'], ['teste', '/teste', 'olho', 'Teste: é golpe ou não é?']].map(([k, h, i, t]) => <Link key={k} href={h}><span className="bola"><Icone n={i} /></span><h2>{t}</h2></Link>)}</div>

      <section className="painel areia" id="golpes"><div className="miolo"><Titulo sub="Toque em um deles para ver os sinais e o que responder. As telas são exemplos, com nomes e valores inventados.">{GOLPES.length} golpes que chegam todos os dias</Titulo><Galeria /></div></section>

      <section className="painel"><div className="miolo"><Titulo sub="Arraste a bolinha para o lado e compare.">Verdadeiro de um lado, falso do outro</Titulo><Compara /></div></section>

      <section className="painel roxo"><div className="miolo"><Titulo sub="Se ouvir uma destas, desligue.">Frases de golpista</Titulo></div>
        <div className="esteira" aria-hidden="true">{FRASES.map((f, i) => <div className="fila" key={i}>{[...f, ...f, ...f, ...f].map(([t, d], k) => <div className="frase" key={k}><b>“{t}”</b><span>{d}</span></div>)}</div>)}</div>
        <ul className="pular">{FRASES.flat().map(([t, d]) => <li key={t}>{t}: {d}</li>)}</ul>
      </section>

      <div className="trio">{NUMEROS.map((x) => <div key={x.n}><p className="it num">{x.n}</p><p>{x.t}</p><small>{x.d}. <a href={x.f.u}>{x.f.t}</a></small></div>)}</div>

      <section className="painel ciano"><div className="miolo dupla">
        <div className="aparelhos" aria-hidden="true"><div className="fone b"><h3>Mamãe</h3><div className="cx">Mãe, preciso de um Pix urgente</div><div className="cx p">Qual é a nossa palavra?</div><div className="cx">Que palavra?</div><div className="cx p">Tchau.</div></div><div className="fone"><h3>Letra do seu tamanho</h3><div className="cx g">Pare. Desligue. Ligue de volta.</div><div className="cx p">A+</div><div className="cx">Ouvir esta página</div></div></div>
        <div className="txt"><h2>Feito para ler, ouvir e pregar na geladeira</h2><p className="lead">Aumente a letra no alto da página, peça para o aparelho ler em voz alta ou imprima o cartaz com os telefones. Funciona no celular, no tablet e no computador.</p><Link className="btn" href="/cartaz">Ver o cartaz</Link></div>
      </div></section>

      <section className="painel"><div className="miolo"><Titulo>Doze hábitos que fecham a porta</Titulo><ul className="azulejos">{HABITOS.map((h) => <li className="azulejo" key={h.t}><Icone n={h.i} /><h3>{h.t}</h3><p>{h.d}</p></li>)}</ul></div></section>

      <section className="painel lima"><div className="miolo dupla"><div className="txt"><h2>Seu pai mudou o jeito de usar o celular?</h2><p className="lead">Muita gente cai e não conta, por vergonha. Há um jeito de puxar a conversa sem bronca e de perceber quando o problema está dentro de casa.</p><Link className="btn preto" href="/familia" style={{ '--sombra': '#e1ff2d' } as React.CSSProperties}>Página da família</Link></div><div className="faq">{PERGUNTAS.slice(0, 4).map(([p, r]) => <details key={p}><summary>{p}</summary><p>{r}</p></details>)}</div></div></section>
      <Socorro />
    </>
  )
}
