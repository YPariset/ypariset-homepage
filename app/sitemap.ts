import type { MetadataRoute } from 'next'
import { LANGS, SITE } from '@/lib/content'

export const revalidate = 86400

export default function sitemap(): MetadataRoute.Sitemap {
  return LANGS.map(lang => ({
    url: `${SITE}/${lang}`,
    lastModified: new Date(),
    changeFrequency: 'daily',
    alternates: { languages: { fr: `${SITE}/fr`, en: `${SITE}/en` } }
  }))
}
