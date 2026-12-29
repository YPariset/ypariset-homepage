import Home from '@/components/home'
import { AVATAR, content, GITHUB, SITE, type Lang } from '@/lib/content'
import { getLive } from '@/lib/live'
import { approxSun, parisNow } from '@/lib/time'

// La page se régénère au plus toutes les cinq minutes ; le navigateur rafraîchit ensuite.
export const revalidate = 300

/** Choisit la palette avant le premier affichage, d'après l'heure de Paris. */
const phaseScript = (sunrise: number, sunset: number) => `(function(){try{
var p=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Paris',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date()).split(':');
var h=+p[0]+p[1]/60,r=${sunrise.toFixed(2)},s=${sunset.toFixed(2)};
document.documentElement.dataset.phase=h<r-.8||h>s+.9?'night':h<r+1?'dawn':h>s-1.2?'dusk':'day'}catch(e){}})()`

export default async function Page({
  params
}: {
  params: Promise<{ lang: string }>
}) {
  const lang = (await params).lang as Lang
  const live = await getLive()
  const sun = live.weather ?? approxSun(parisNow().day)
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Yoann Pariset',
    url: SITE,
    image: AVATAR,
    worksFor: { '@type': 'Organization', name: 'CNP Assurances' },
    jobTitle: lang === 'fr' ? 'Développeur full-stack' : 'Full-stack developer',
    sameAs: [GITHUB]
  }
  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html: phaseScript(sun.sunrise, sun.sunset)
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
      />
      <Home lang={lang} t={content[lang]} initial={live} />
    </>
  )
}
