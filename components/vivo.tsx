'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { CANAIS, GOLPES } from '@/lib/golpes'
import { TESTE } from '@/lib/conteudo'
import { Icone, Marca, Tela } from './arte'

const MENU = [['/golpes', 'Golpes'], ['/previna-se', 'Previna-se'], ['/cai-num-golpe', 'Caí num golpe'], ['/familia', 'Família'], ['/telefones', 'Telefones']]
export function Topo() {
  const p = usePathname(); const [aberto, abrir] = useState(false); const [n, setN] = useState(1)
  useEffect(() => { setN(Number(document.documentElement.dataset.letra) || 1) }, [])
  useEffect(() => abrir(false), [p])
  const letra = (v: number) => { const x = Math.min(3, Math.max(1, v)); setN(x); document.documentElement.dataset.letra = String(x); try { localStorage.setItem('letra', String(x)) } catch { /* navegador sem armazenamento */ } }
  return (
    <header className="topo" data-aberto={aberto}>
      <Link href="/" className="marca"><Marca /><span>Proteja seu Idoso</span></Link>
      <nav id="menu" aria-label="Principal">{MENU.map(([h, t]) => <Link key={h} href={h} aria-current={p.startsWith(h) ? 'page' : undefined}>{t}</Link>)}</nav>
      <div className="letra" role="group" aria-label="Tamanho da letra"><button onClick={() => letra(n - 1)} disabled={n === 1} aria-label="Diminuir a letra">A-</button><button onClick={() => letra(n + 1)} disabled={n === 3} aria-label="Aumentar a letra">A+</button></div>
      <Link href="/teste" className="btn">Faça o teste</Link>
      <button className="abre" aria-expanded={aberto} aria-controls="menu" aria-label="Menu" onClick={() => abrir(!aberto)}><Icone n="menu" /></button>
    </header>
  )
}

export function Galeria() {
  const [c, setC] = useState<string>('Todos'); const L = GOLPES.filter((g) => c === 'Todos' || g.canal === c)
  return (
    <>
      <div className="abas" role="group" aria-label="Onde o golpe acontece">{CANAIS.map((x) => <button key={x} aria-pressed={c === x} onClick={() => setC(x)}>{x}</button>)}</div>
      <p className="pular" role="status">{L.length} golpes</p>
      <div className="grade">{L.map((g) => <Link key={g.slug} href={`/golpes/${g.slug}`} className="carta"><span className="mold"><Tela t={g.tela} /><i aria-hidden="true"><b>Ver como funciona</b></i></span><h3>{g.nome}</h3><p>{g.resumo}</p></Link>)}</div>
    </>
  )
}

export function Compara() {
  const r = useRef<HTMLDivElement>(null)
  return (
    <div className="compara" ref={r}>
      <div className="lado certo"><div className="conteudo"><p className="rot">Aviso verdadeiro</p><p className="linha">Aparece dentro do aplicativo que você abriu.</p><p className="linha">Chama você pelo nome completo e espera a sua resposta.</p><p className="linha">Não tem link e não pede senha.</p><p className="linha">Continua valendo se você ligar amanhã para conferir.</p></div></div>
      <div className="lado falso" aria-label="Mensagem falsa"><div className="conteudo"><p className="rot">Mensagem falsa</p><p className="linha">Chega por mensagem, de um número qualquer.</p><p className="linha">Começa com &quot;Prezado cliente&quot; e termina com ameaça.</p><p className="linha">Traz um link ou um telefone para você ligar agora.</p><p className="linha">Perde a validade em minutos, para você não pensar.</p></div></div>
      <input type="range" min="0" max="100" defaultValue="50" aria-label="Arraste para comparar a mensagem falsa com o aviso verdadeiro" onChange={(e) => r.current?.style.setProperty('--c', `${e.target.value}%`)} />
      <span className="fio" />
    </div>
  )
}

export function Ouvir({ alvo = 'conteudo' }: { alvo?: string }) {
  const [on, setOn] = useState(false); const [tem, setTem] = useState(false)
  useEffect(() => { setTem('speechSynthesis' in window); return () => { if ('speechSynthesis' in window) speechSynthesis.cancel() } }, [])
  if (!tem) return null
  const tocar = () => {
    if (on) { speechSynthesis.cancel(); setOn(false); return }
    const partes = [...document.querySelectorAll(`#${alvo} :is(h1,h2,h3,p,li,q)`)].filter((e) => !e.closest('[aria-hidden=true],.nao-ouvir') && !e.querySelector('h2,h3,p,li')).map((e) => e.textContent?.trim()).filter(Boolean) as string[]
    speechSynthesis.cancel()
    partes.forEach((t, i) => { const u = new SpeechSynthesisUtterance(t); u.lang = 'pt-BR'; u.rate = 0.92; if (i === partes.length - 1) u.onend = () => setOn(false); speechSynthesis.speak(u) })
    setOn(true)
  }
  return <button className="ouvir nao-imprime" onClick={tocar} aria-pressed={on}><Icone n={on ? 'pausa' : 'som'} />{on ? 'Parar a leitura' : 'Ouvir esta página'}</button>
}
export const Imprimir = () => <button className="btn nao-imprime" onClick={() => print()}>Imprimir o cartaz</button>

export function Quiz() {
  const [i, setI] = useState(0); const [r, setR] = useState<boolean | null>(null); const [ok, setOk] = useState(0); const alvo = useRef<HTMLDivElement>(null)
  useEffect(() => { if (r !== null || i) alvo.current?.focus() }, [i, r])
  const q = TESTE[i]
  if (!q) return (
    <div className="quiz" ref={alvo} tabIndex={-1}><p className="it" style={{ fontSize: '3rem' }}>{ok} de {TESTE.length}</p><p className="lead">{ok === TESTE.length ? 'Você acertou tudo. Agora faça com alguém da família: explicar é o melhor treino.' : ok > 4 ? 'Você está atento. Veja de novo os que passaram, porque o golpista só precisa de um.' : 'Foi bom errar aqui, onde não custa nada. Leia as páginas dos golpes e tente outra vez.'}</p><div className="btns"><button className="btn" onClick={() => { setI(0); setR(null); setOk(0) }}>Fazer de novo</button><Link className="btn claro" href="/golpes">Ver os golpes</Link></div></div>
  )
  const acertou = r === q.golpe
  return (
    <div className="quiz" ref={alvo} tabIndex={-1}>
      <div className="barra" role="progressbar" aria-label="Andamento" aria-valuenow={i + 1} aria-valuemin={1} aria-valuemax={TESTE.length}><i style={{ width: `${((i + (r === null ? 0 : 1)) / TESTE.length) * 100}%` }} /></div>
      <p><b>Situação {i + 1} de {TESTE.length}</b>, {q.de.toLowerCase()}</p><p className="caso">{q.q}</p>
      {r === null ? <div className="btns"><button className="btn preto" onClick={() => { setR(true); if (q.golpe) setOk(ok + 1) }}>É golpe</button><button className="btn claro" onClick={() => { setR(false); if (!q.golpe) setOk(ok + 1) }}>Parece seguro</button></div>
        : <div className={`resp${acertou ? ' ok' : ''}`} role="status"><h3>{acertou ? 'Isso mesmo.' : q.golpe ? 'Cuidado: é golpe.' : 'Esta era segura.'}</h3><p>{q.por}</p>{q.s && <Link href={`/golpes/${q.s}`}>Entender este golpe</Link>}<button className="btn" onClick={() => { setI(i + 1); setR(null) }}>{i + 1 === TESTE.length ? 'Ver o resultado' : 'Próxima'}</button></div>}
    </div>
  )
}
