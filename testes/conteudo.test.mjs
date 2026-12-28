import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { GOLPES } from '../lib/golpes.ts'
import { ATAQUES } from '../lib/ataques.ts'
import { LEGAL } from '../lib/legal.ts'
import * as C from '../lib/conteudo.ts'

test('endereços não se repetem', () => {
  for (const l of [GOLPES, ATAQUES, LEGAL]) assert.equal(new Set(l.map((x) => x.slug)).size, l.length)
})
test('todo golpe traz sinais, o que fazer e o que fazer depois', () => {
  for (const g of GOLPES) for (const k of ['como', 'sinais', 'faca', 'caiu']) assert.ok(g[k].length >= 3, `${g.slug}: ${k}`)
})
test('o teste aponta para golpes que existem', () => {
  for (const q of C.TESTE) if (q.s) assert.ok(GOLPES.some((g) => g.slug === q.s), q.s)
  assert.ok(C.TESTE.some((q) => q.golpe) && C.TESTE.some((q) => !q.golpe))
})
test('números e leis têm fonte', () => {
  for (const n of C.NUMEROS) assert.match(n.f.u, /^https:/)
  for (const d of C.DIREITOS) assert.match(d.f, /planalto\.gov\.br/)
})
test('as fotos da equipe existem', () => {
  for (const e of C.EQUIPE) assert.ok(existsSync(new URL(`../public/equipe/${e.f}`, import.meta.url)), e.f)
})
test('sem travessão nem texto de preenchimento', () => {
  assert.doesNotMatch(JSON.stringify([GOLPES, ATAQUES, LEGAL, C]), /[—–]|lorem|XXX/i)
})
