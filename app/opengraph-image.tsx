import { ImageResponse } from 'next/og'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export const alt = 'Golpista tem pressa. Você não precisa ter. Proteja seu Idoso.'
export default function Og() {
  return new ImageResponse(<div style={{ width: '100%', height: '100%', background: '#000', display: 'flex', padding: 24 }}><div style={{ flex: 1, background: '#3cf0f2', borderRadius: 40, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '56px 64px' }}><div style={{ display: 'flex', fontSize: 92, fontWeight: 700, lineHeight: 1.04, letterSpacing: -4 }}>Golpista tem pressa. Você não precisa ter.</div><div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 34 }}><div style={{ display: 'flex', background: '#e1ff2d', border: '4px solid #000', borderRadius: 60, padding: '18px 40px' }}>Proteja seu Idoso</div><div style={{ display: 'flex' }}>idoso.ltdestacio.com.br</div></div></div></div>, size)
}
