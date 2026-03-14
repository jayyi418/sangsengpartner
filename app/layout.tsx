import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '상생 파트너스 | 사장님의 감에 AI의 데이터를 더하다',
  description: '소상공인을 위한 AI 기반 SNS 트렌드·유동인구 분석 플랫폼. 이제 데이터는 대기업만의 것이 아닙니다.',
  openGraph: {
    type: 'website',
    title: '상생 파트너스 | 사장님의 감에 AI의 데이터를 더하다',
    description: '소상공인을 위한 AI 기반 SNS 트렌드·유동인구 분석 플랫폼. 이제 데이터는 대기업만의 것이 아닙니다.',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
