import { ATAQUES } from '@/lib/ataques'
import { SITE } from '@/lib/conteudo'
import { GOLPES } from '@/lib/golpes'
import { LEGAL } from '@/lib/legal'
export default function sitemap() { return ['', '/golpes', '/ataques', '/previna-se', '/cai-num-golpe', '/familia', '/telefones', '/teste', '/direitos', '/glossario', '/cartaz', '/sobre', ...GOLPES.map((g) => `/golpes/${g.slug}`), ...ATAQUES.map((a) => `/ataques/${a.slug}`), ...LEGAL.map((l) => `/legal/${l.slug}`)].map((c) => ({ url: SITE.url + c, lastModified: '2026-12-27' })) }
