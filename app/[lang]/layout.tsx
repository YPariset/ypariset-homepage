import type { Metadata, Viewport } from 'next'
import { Bricolage_Grotesque } from 'next/font/google'
import { notFound } from 'next/navigation'
import { content, LANGS, SITE, type Lang } from '@/lib/content'
import '../globals.css'

const font = Bricolage_Grotesque({
  subsets: ['latin'],
  axes: ['opsz', 'wdth'],
  variable: '--font'
})

export const dynamicParams = false
export const generateStaticParams = () => LANGS.map(lang => ({ lang }))

export const viewport: Viewport = {
  themeColor: '#0e1a33',
  viewportFit: 'cover'
}

type Props = { children: React.ReactNode; params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params
  const t = content[lang as Lang]
  if (!t) return {}
  return {
    metadataBase: new URL(SITE),
    title: t.title,
    description: t.description,
    alternates: {
      canonical: `/${lang}`,
      languages: { fr: '/fr', en: '/en', 'x-default': '/' }
    },
    openGraph: {
      type: 'website',
      siteName: 'Yoann Pariset',
      title: t.title,
      description: t.description,
      url: `/${lang}`,
      locale: lang === 'fr' ? 'fr_FR' : 'en_US'
    },
    twitter: { card: 'summary_large_image' },
    verification: { google: 'M9Xt3EbLlVqLBWyrz-rqk77PZZdUudq4VqrBtv8LEqE' }
  }
}

export default async function Layout({ children, params }: Props) {
  const { lang } = await params
  if (!(lang in content)) notFound()
  return (
    <html lang={lang} className={font.variable} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  )
}
