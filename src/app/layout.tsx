import type { Metadata } from 'next'
import './globals.css'

const title = '휴머닉스 | Body Engineering'
const description =
  'Body Engineering : We engineer the human body. 인간 신체를 공학으로 다루는 휴머닉스 — 체성분 다음은 체성능.'

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL?.trim() || 'https://www.humanics.kr'
  ),
  title,
  description,
  openGraph: {
    title,
    description,
    type: 'website',
    locale: 'ko_KR',
    images: [{ url: '/images/logo-vertical.png', alt: 'HUMANICS' }],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  )
}
