import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '상생파트너스 | 사장님의 감에 AI의 데이터를 더하다',
  description: '소상공인을 위한 AI 기반 SNS 트렌드·유동인구 분석 플랫폼. 이제 데이터는 대기업만의 것이 아닙니다.',
  openGraph: {
    type: 'website',
    title: '상생파트너스 | 사장님의 감에 AI의 데이터를 더하다',
    description: '소상공인을 위한 AI 기반 SNS 트렌드·유동인구 분석 플랫폼.',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Nanum+Myeongjo:wght@400;700;800&display=swap"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
