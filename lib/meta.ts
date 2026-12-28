import type { Metadata } from 'next'
export const meta = (title: string, description: string, caminho: string): Metadata => ({ title, description, alternates: { canonical: caminho }, openGraph: { title, description, url: caminho, siteName: 'Proteja seu Idoso', locale: 'pt_BR', type: 'website', images: ['/opengraph-image'] } })
