import type { ReactNode } from 'react'
import type { Tela as T } from '@/lib/golpes'

export const Brilho = () => <svg className="brilho" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 0c1.600 13 6.500 18.200 20 20-13.500 1.800-18.400 7-20 20-1.600-13-6.500-18.200-20-20C13.500 18.200 18.400 13 20 0Z" /></svg>

/** Marca: um guarda-chuva cujo cabo é uma bengala. */
export const Marca = () => <svg viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" rx="12" /><path d="M7 25C7 14.500 14.600 8 24 8s17 6.500 17 17c-2-2.700-6.500-2.700-8.500 0-2-2.700-6.500-2.700-8.500 0-2-2.700-6.500-2.700-8.500 0-2-2.700-6.500-2.700-8.500 0Z" fill="#e1ff2d" /><path d="M24 24v11.500a4 4 0 0 0 8 0" fill="none" stroke="#fff" strokeWidth="3.600" strokeLinecap="round" /></svg>

const D: Record<string, ReactNode> = {
  pausa: <><circle cx="24" cy="24" r="18" /><path d="M19 17v14M29 17v14" /></>,
  fone: <path d="M12 8h7l3 9-5 4c2 5 5 8 10 10l4-5 9 3v7c0 2-2 4-4 4C20 40 8 28 8 12c0-2 2-4 4-4Z" />,
  palavra: <><path d="M6 10h36v22H22l-9 8v-8H6Z" /><path d="M16 21h.1M24 21h.1M32 21h.1" strokeWidth="5" /></>,
  cadeado: <><rect x="9" y="21" width="30" height="20" rx="5" /><path d="M15 21v-6a9 9 0 0 1 18 0v6M24 29v5" /></>,
  olho: <><path d="M4 24s7-13 20-13 20 13 20 13-7 13-20 13S4 24 4 24Z" /><circle cx="24" cy="24" r="5.500" /></>,
  limite: <><path d="M7 34a17 17 0 1 1 34 0M24 34l8-11" /><path d="M7 41h34" /></>,
  duas: <><path d="M5 42V8h18v34M23 42V8h20v34M3 42h42" /><path d="M17 25h.1M29 25h.1" strokeWidth="5" /></>,
  nuvem: <><rect x="13" y="4" width="22" height="40" rx="5" /><path d="M24 14v13M18.500 22l5.500 5.500 5.500-5.500" /></>,
  extrato: <><path d="M10 5h28v38l-7-5-7 5-7-5-7 5Z" /><path d="M17 15h14M17 23h14M17 31h7" /></>,
  cartao: <><rect x="4" y="11" width="40" height="27" rx="5" /><path d="M4 19h40M11 30h9" /></>,
  documento: <><rect x="4" y="9" width="40" height="30" rx="5" /><circle cx="16" cy="21" r="5" /><path d="M8 33c1-5 15-5 16 0M30 19h8M30 27h8" /></>,
  conversa: <><path d="M4 8h27v19H17l-7 6v-6H4Z" /><path d="M36 17h8v19h-5v6l-7-6H20v-3" /></>,
  socorro: <><circle cx="24" cy="24" r="19" /><circle cx="24" cy="24" r="8" /><path d="m10.500 10.500 8 8M29.500 29.500l8 8M37.500 10.500l-8 8M18.500 29.500l-8 8" /></>,
  som: <><path d="M6 18h8l10-9v30l-10-9H6ZM31 17c4 4 4 10 0 14M36.500 11.500c7 7 7 18 0 25" /></>,
  menu: <path d="M8 14h32M8 24h32M8 34h32" />,
  impressora: <><path d="M13 17V5h22v12M13 35H6V17h36v18h-7" /><path d="M13 28h22v15H13Z" /></>,
}
export const Icone = ({ n }: { n: string }) => <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{D[n]}</svg>

/** Desenho de como o golpe chega. É ilustração: quem lê por voz ouve só o resumo. */
export function Tela({ t, mini }: { t: T; mini?: boolean }) {
  return (
    <div className={`tela ${t.tipo}${mini ? ' mini' : ''}`} aria-hidden="true">
      <span className="de">{t.de}</span>
      {t.linhas.map((l) => <p key={l}>{l}</p>)}
      {t.destaque && <span className="des">{t.destaque}</span>}
      {t.tipo === 'ligacao' && <span className="atende"><i /><i /></span>}
    </div>
  )
}
