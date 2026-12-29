export const LANGS = ['fr', 'en'] as const
export type Lang = (typeof LANGS)[number]

export const SITE = 'https://www.ypariset.fr'
export const EMAIL = 'ypariset@proton.me'
export const GITHUB = 'https://github.com/YPariset'
/** Toujours l'avatar actuel du compte GitHub. */
export const AVATAR = 'https://avatars.githubusercontent.com/u/73472880?v=4'

const fr = {
  title: 'Yoann Pariset, développeur full-stack',
  description:
    'Sites, applis et mondes en 3D fabriqués par Yoann Pariset : Pokezoo, WatchAnything, Villa 3D. Un site qui vit à l’heure et à la météo de Paris.',
  language: 'Langue',
  skip: 'Aller au contenu',
  nav: {
    projects: 'Projets',
    activity: 'Activité',
    path: 'Parcours',
    contact: 'Contact'
  },
  hero: {
    lead: 'Développeur full-stack chez CNP Assurances. Pour le plaisir, je fabrique des sites, des applis et des petits mondes en 3D.',
    hint: 'Trois projets perso habitent cette île. Fais-la tourner, ou choisis-en un.',
    island: 'Île en 3D avec un enclos de créatures, un phare et une villa'
  },
  time: {
    live: 'À Paris, il est',
    preview: 'Aperçu à',
    slider: 'Heure affichée sur l’île',
    back: 'Revenir au direct',
    noWeather: 'météo indisponible'
  },
  online: 'En ligne',
  offline: 'Injoignable pour l’instant',
  pokezoo: {
    title: 'Pokezoo',
    text: 'Un Pokédex que l’on range comme un zoo : par type, génération, couleur ou stade d’évolution. La recherche s’ouvre au clavier en quatre langues, et tous les sets du jeu de cartes sont à feuilleter.',
    today: 'Le Pokémon du jour',
    species: 'espèces au Pokédex',
    sets: 'sets de cartes',
    open: 'Ouvrir Pokezoo',
    see: 'Voir la fiche de',
    missing:
      'Le Pokémon du jour se cache. Il reviendra à la prochaine mise à jour.'
  },
  watch: {
    title: 'WatchAnything',
    text: 'Tu décris une condition, il surveille la page et t’écrit quand elle devient vraie. Un prix qui baisse, une taille de retour en stock, un créneau qui se libère.',
    open: 'Ouvrir WatchAnything',
    alpha: 'Alpha privée',
    demo: 'Essaie avec la température à Paris',
    when: 'Préviens-moi quand il fait moins de',
    now: 'Mesure actuelle',
    yes: 'Condition vraie',
    no: 'Condition fausse',
    fired: 'L’alerte partirait maintenant.',
    waiting: 'Rien à signaler, il continue de veiller.',
    note: 'Démonstration sur cette page, aucun e-mail n’est envoyé.',
    missing: 'La mesure est indisponible, la démonstration reviendra avec elle.'
  },
  villa: {
    title: 'Villa 3D',
    text: 'Visiter un appartement avant qu’il existe : déplacer les meubles, changer les finitions, vérifier les mesures, depuis un téléphone ou un ordinateur.',
    privacy:
      'Le vrai logement reste privé. Cette chambre est inventée pour te laisser essayer.',
    access: 'Accès privé',
    wall: 'Couleur du mur',
    colors: ['Sapin', 'Terre cuite', 'Nuit', 'Moutarde'],
    layout: 'Agencement',
    layouts: ['Centré', 'Bureau au mur', 'Bureau à la fenêtre'],
    canvas: 'Chambre en 3D vue en coupe'
  },
  activity: {
    title: 'Activité',
    total: 'contributions sur GitHub en un an',
    calendar:
      'Calendrier des contributions GitHub des vingt dernières semaines',
    repos: 'Dépôts publics actifs cette année',
    missing: 'GitHub ne répond pas pour l’instant.',
    profile: 'Voir le profil GitHub'
  },
  path: {
    title: 'Parcours',
    photo: 'Avatar de Yoann, caché derrière son ordinateur',
    intro:
      'J’ai commencé par le support informatique, passé une année à Sydney, puis appris à coder en autodidacte avant d’en faire mon métier. J’aime la musique, les voyages et les jeux vidéo, et ça se voit dans ce que je fabrique.',
    groups: [
      {
        name: 'Expériences',
        steps: [
          [
            'Depuis 2024',
            'Concepteur développeur en CDI',
            'CNP Assurances',
            ''
          ],
          [
            '2021 – 2024',
            'Concepteur développeur en alternance',
            'CNP Assurances',
            'Java et Spring Boot, migration de Struts vers Spring et Thymeleaf, tests JUnit.'
          ],
          [
            '2021',
            'Stage de développeur full-stack',
            'Mila Capital, Paris',
            'Site web en PHP, MySQL et JavaScript.'
          ],
          [
            '2019 – 2021',
            'Auto-entrepreneur',
            'Web-Planning',
            'Sites web, supports commerciaux et solutions de helpdesk.'
          ],
          [
            '2014 – 2017',
            'Technicien helpdesk en alternance',
            'Château d’eau, La Courneuve',
            'Diagnostic des pannes et assistance, au téléphone et sur place.'
          ]
        ]
      },
      {
        name: 'Formations',
        steps: [
          [
            '2022 – 2024',
            'Mastère Lead Developer Java',
            'École PMN, Nanterre',
            'Diplôme obtenu.'
          ],
          [
            '2021 – 2022',
            'Licence pro Projet web et mobile',
            'Sorbonne Université, Paris',
            ''
          ],
          [
            '2020 – 2021',
            'Analyste développeur d’applications',
            'ESIEE-IT, Paris',
            ''
          ],
          ['2017 – 2018', 'Anglais intensif', 'ELC, Sydney', ''],
          [
            '2014 – 2017',
            'Bac pro Systèmes électroniques numériques',
            'UTEC, Marne-la-Vallée',
            ''
          ]
        ]
      }
    ]
  },
  cv: {
    title: 'Mon CV',
    text: 'Passe la souris pour trouver le QR code, puis scanne-le avec ton téléphone.',
    touch:
      'Touche le cadre pour faire apparaître le QR code, ou télécharge le PDF.',
    button: 'Télécharger le PDF',
    qr: 'Ouvrir le CV en PDF'
  },
  contact: {
    title: 'Un projet, une idée ?',
    text: 'Écris-moi, je lis tout.'
  },
  footer: {
    updated: 'Données actualisées à'
  },
  notFound: ['Cette page a quitté l’île.', 'Retour à l’accueil']
}

export type Content = typeof fr

const en: Content = {
  title: 'Yoann Pariset, full-stack developer',
  description:
    'Websites, apps and 3D worlds made by Yoann Pariset: Pokezoo, WatchAnything, Villa 3D. A site that follows the time and weather in Paris.',
  language: 'Language',
  skip: 'Skip to content',
  nav: {
    projects: 'Projects',
    activity: 'Activity',
    path: 'Background',
    contact: 'Contact'
  },
  hero: {
    lead: 'Full-stack developer at CNP Assurances. For fun, I make websites, apps and small 3D worlds.',
    hint: 'Three side projects live on this island. Spin it, or pick one.',
    island: '3D island with a creature pen, a lighthouse and a villa'
  },
  time: {
    live: 'In Paris, it is',
    preview: 'Preview at',
    slider: 'Time shown on the island',
    back: 'Back to live',
    noWeather: 'weather unavailable'
  },
  online: 'Online',
  offline: 'Unreachable right now',
  pokezoo: {
    title: 'Pokezoo',
    text: 'A Pokédex you arrange like a zoo: by type, generation, colour or evolution stage. Search opens from the keyboard in four languages, and every trading card set is there to browse.',
    today: 'Pokémon of the day',
    species: 'species in the Pokédex',
    sets: 'card sets',
    open: 'Open Pokezoo',
    see: 'See the page for',
    missing:
      'The Pokémon of the day is hiding. It will be back with the next update.'
  },
  watch: {
    title: 'WatchAnything',
    text: 'Describe a condition, it watches the page and emails you when it becomes true. A price that drops, a size back in stock, a slot that opens up.',
    open: 'Open WatchAnything',
    alpha: 'Private alpha',
    demo: 'Try it with the temperature in Paris',
    when: 'Tell me when it is colder than',
    now: 'Current reading',
    yes: 'Condition is true',
    no: 'Condition is false',
    fired: 'The alert would go out now.',
    waiting: 'Nothing to report, still watching.',
    note: 'Demo running on this page, no email is sent.',
    missing: 'The reading is unavailable, the demo will return with it.'
  },
  villa: {
    title: 'Villa 3D',
    text: 'Walk through a flat before it exists: move the furniture, change the finishes, check the measurements, on a phone or a computer.',
    privacy:
      'The real home stays private. This bedroom is made up so you can play with it.',
    access: 'Private access',
    wall: 'Wall colour',
    colors: ['Pine', 'Terracotta', 'Midnight', 'Mustard'],
    layout: 'Layout',
    layouts: ['Centred', 'Desk by the wall', 'Desk by the window'],
    canvas: '3D cutaway of a bedroom'
  },
  activity: {
    title: 'Activity',
    total: 'GitHub contributions in a year',
    calendar: 'GitHub contribution calendar for the last twenty weeks',
    repos: 'Public repositories active this year',
    missing: 'GitHub is not answering right now.',
    profile: 'See the GitHub profile'
  },
  path: {
    title: 'Background',
    photo: 'Avatar of Yoann, hiding behind a laptop',
    intro:
      'I started out in IT support, spent a year in Sydney, then taught myself to code before making it my job. I love music, travel and video games, and it shows in what I make.',
    groups: [
      {
        name: 'Experience',
        steps: [
          ['Since 2024', 'Software developer, permanent', 'CNP Assurances', ''],
          [
            '2021 – 2024',
            'Software developer, apprentice',
            'CNP Assurances',
            'Java and Spring Boot, migration from Struts to Spring and Thymeleaf, JUnit tests.'
          ],
          [
            '2021',
            'Full-stack developer, intern',
            'Mila Capital, Paris',
            'Website in PHP, MySQL and JavaScript.'
          ],
          [
            '2019 – 2021',
            'Self-employed',
            'Web-Planning',
            'Websites, sales material and helpdesk solutions.'
          ],
          [
            '2014 – 2017',
            'Helpdesk technician, apprentice',
            'Château d’eau, La Courneuve',
            'Troubleshooting and user support, by phone and on site.'
          ]
        ]
      },
      {
        name: 'Education',
        steps: [
          [
            '2022 – 2024',
            'Master’s level degree, Lead Java Developer',
            'École PMN, Nanterre',
            'Graduated.'
          ],
          [
            '2021 – 2022',
            'Bachelor’s in web and mobile projects',
            'Sorbonne University, Paris',
            ''
          ],
          [
            '2020 – 2021',
            'Application analyst developer',
            'ESIEE-IT, Paris',
            ''
          ],
          ['2017 – 2018', 'Intensive English', 'ELC, Sydney', ''],
          [
            '2014 – 2017',
            'Vocational diploma in digital electronic systems',
            'UTEC, Marne-la-Vallée',
            ''
          ]
        ]
      }
    ]
  },
  cv: {
    title: 'My resume',
    text: 'Move the mouse to find the QR code, then scan it with your phone.',
    touch: 'Tap the frame to reveal the QR code, or download the PDF.',
    button: 'Download the PDF',
    qr: 'Open the resume as a PDF'
  },
  contact: {
    title: 'A project, an idea?',
    text: 'Write to me, I read everything.'
  },
  footer: {
    updated: 'Data refreshed at'
  },
  notFound: ['This page has left the island.', 'Back to the homepage']
}

export const content: Record<Lang, Content> = { fr, en }

const typesFr: Record<string, string> = {
  normal: 'Normal',
  fire: 'Feu',
  water: 'Eau',
  electric: 'Électrik',
  grass: 'Plante',
  ice: 'Glace',
  fighting: 'Combat',
  poison: 'Poison',
  ground: 'Sol',
  flying: 'Vol',
  psychic: 'Psy',
  bug: 'Insecte',
  rock: 'Roche',
  ghost: 'Spectre',
  dragon: 'Dragon',
  dark: 'Ténèbres',
  steel: 'Acier',
  fairy: 'Fée'
}
export const typeName = (type: string, lang: Lang) =>
  lang === 'fr'
    ? (typesFr[type] ?? type)
    : type[0].toUpperCase() + type.slice(1)

/** Codes météo de l'OMM, tels que renvoyés par Open-Meteo. */
export function weatherName(code: number, lang: Lang) {
  const [f, e] =
    code === 0
      ? ['ciel dégagé', 'clear sky']
      : code <= 2
        ? ['quelques nuages', 'a few clouds']
        : code === 3
          ? ['ciel couvert', 'overcast']
          : code <= 48
            ? ['brouillard', 'fog']
            : code <= 57
              ? ['bruine', 'drizzle']
              : code <= 67
                ? ['pluie', 'rain']
                : code <= 77
                  ? ['neige', 'snow']
                  : code <= 82
                    ? ['averses', 'showers']
                    : code <= 86
                      ? ['averses de neige', 'snow showers']
                      : ['orage', 'thunderstorm']
  return lang === 'fr' ? f : e
}
