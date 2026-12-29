import type { NextConfig } from 'next'

const config: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'avatars.githubusercontent.com',
        pathname: '/u/73472880'
      },
      {
        protocol: 'https',
        hostname: 'raw.githubusercontent.com',
        pathname: '/PokeAPI/sprites/**'
      }
    ]
  },
  async rewrites() {
    return [{ source: '/cv', destination: '/cv.pdf' }]
  },
  async headers() {
    return ['/cv', '/cv.pdf'].map(source => ({
      source,
      headers: [
        {
          key: 'Content-Disposition',
          value: 'inline; filename="CV-Yoann-Pariset.pdf"'
        },
        // Le CV se consulte depuis le site, pas depuis les moteurs de recherche.
        { key: 'X-Robots-Tag', value: 'noindex' }
      ]
    }))
  },
  async redirects() {
    // Un navigateur réglé dans une autre langue que le français arrive en anglais.
    const notFrench = [
      {
        type: 'header' as const,
        key: 'accept-language',
        value: '(?!fr|FR|\\*).+'
      }
    ]
    // Adresses de l'ancien site (2022).
    const old = (from: string, lang: string) => [
      {
        source: `${from}/bio-details`,
        destination: `/${lang}#parcours`,
        permanent: true
      },
      {
        source: `${from}/works/:slug*`,
        destination: `/${lang}#pokezoo`,
        permanent: true
      }
    ]
    return [
      { source: '/', has: notFrench, destination: '/en', permanent: false },
      { source: '/', destination: '/fr', permanent: false },
      ...old('', 'fr'),
      ...old('/fr-FR', 'fr'),
      ...old('/en-US', 'en'),
      { source: '/fr-FR', destination: '/fr', permanent: true },
      { source: '/en-US', destination: '/en', permanent: true }
    ]
  }
}

export default config
