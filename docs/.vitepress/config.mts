import { defineConfig } from 'vitepress'

const dcSidebar = [
  {
    text: 'DC UHC',
    items: [
      { text: 'Présentation', link: '/dc-uhc/' },
      { text: 'Explications', link: '/dc-uhc/explications' }
    ]
  },
  {
    text: 'Rôles',
    link: '/dc-uhc/roles/',
    collapsed: false,
    items: [
      {
        text: '🛡️ Justice League',
        link: '/dc-uhc/roles/justice-league/',
        collapsed: true,
        items: [
          {
            text: 'Arrow',
            link: '/dc-uhc/roles/justice-league/arrow/',
            collapsed: true,
            items: [{ text: 'Sacrifice', link: '/dc-uhc/roles/justice-league/arrow/sacrifice' }]
          },
          { text: 'Flash', link: '/dc-uhc/roles/justice-league/flash' },
          { text: 'Super Girl', link: '/dc-uhc/roles/justice-league/super-girl' },
          {
            text: 'Super Man',
            link: '/dc-uhc/roles/justice-league/super-man/',
            collapsed: true,
            items: [{ text: 'Armure noire', link: '/dc-uhc/roles/justice-league/super-man/armure-noir' }]
          },
          { text: 'Bat Women', link: '/dc-uhc/roles/justice-league/bat-women' },
          { text: 'Batman', link: '/dc-uhc/roles/justice-league/batman' },
          { text: 'Martian Man Hunter', link: '/dc-uhc/roles/justice-league/martian-man-hunter' },
          { text: 'Black Lightning', link: '/dc-uhc/roles/justice-league/black-lightning' },
          { text: 'Fire Storm V1', link: '/dc-uhc/roles/justice-league/fire-storm-v1' },
          { text: 'Fire Storm V2', link: '/dc-uhc/roles/justice-league/fire-storm-v2' },
          { text: 'Frost (Gentil)', link: '/dc-uhc/roles/justice-league/frost-gentil' },
          { text: 'Sarah Lance', link: '/dc-uhc/roles/justice-league/sarah-lance' },
          { text: 'Iris', link: '/dc-uhc/roles/justice-league/iris' },
          { text: 'Felicity', link: '/dc-uhc/roles/justice-league/felicity' },
          { text: 'Citizen Steel', link: '/dc-uhc/roles/justice-league/citizen-steel' },
          { text: "Soldat d'Argus", link: '/dc-uhc/roles/justice-league/soldat-dargus' }
        ]
      },
      {
        text: '💀 Villains',
        link: '/dc-uhc/roles/villains/',
        collapsed: true,
        items: [
          { text: 'Clifford deVoe', link: '/dc-uhc/roles/villains/clifford-devoe' },
          { text: 'Prometheus', link: '/dc-uhc/roles/villains/prometheus' },
          { text: 'Zoom', link: '/dc-uhc/roles/villains/zoom' },
          { text: 'Ricardo Diaz', link: '/dc-uhc/roles/villains/ricardo-diaz' },
          { text: 'Deathstroke', link: '/dc-uhc/roles/villains/deathstroke' },
          { text: 'Frost (Méchant)', link: '/dc-uhc/roles/villains/frost-mechant' },
          { text: 'Savitar', link: '/dc-uhc/roles/villains/savitar' },
          { text: 'Godspeed', link: '/dc-uhc/roles/villains/godspeed' },
          { text: 'Chronos', link: '/dc-uhc/roles/villains/chronos' },
          { text: "Ra's al Ghul", link: '/dc-uhc/roles/villains/ras-al-ghul' },
          { text: 'Lex Luthor', link: '/dc-uhc/roles/villains/lex-luthor' },
          { text: 'Shadowspire', link: '/dc-uhc/roles/villains/shadowspire' }
        ]
      },
      {
        text: '⚡ Legion of Doom',
        link: '/dc-uhc/roles/legion-of-doom/',
        collapsed: true,
        items: [
          { text: 'Reverse Flash', link: '/dc-uhc/roles/legion-of-doom/reverse-flash' },
          { text: 'Dark Archer', link: '/dc-uhc/roles/legion-of-doom/dark-archer' },
          { text: 'Damien Darhk', link: '/dc-uhc/roles/legion-of-doom/damien-darhk' },
          { text: 'Captain Cold', link: '/dc-uhc/roles/legion-of-doom/captain-cold' },
          { text: 'League of Assassins', link: '/dc-uhc/roles/legion-of-doom/league-of-assassins' },
          { text: 'Hive Soldier', link: '/dc-uhc/roles/legion-of-doom/hive-soldier' }
        ]
      },
      {
        text: '⚖️ Neutres',
        link: '/dc-uhc/roles/neutres/',
        collapsed: true,
        items: [
          { text: 'Anti-Monitor', link: '/dc-uhc/roles/neutres/anti-monitor' },
          { text: 'Vandal Savage', link: '/dc-uhc/roles/neutres/vandal-savage' }
        ]
      },
      {
        text: '🎒 Items',
        link: '/dc-uhc/roles/items/',
        collapsed: true,
        items: [
          { text: 'Bague', link: '/dc-uhc/roles/items/bague' },
          { text: 'Livre de la destinée', link: '/dc-uhc/roles/items/livre-de-la-destinee' }
        ]
      }
    ]
  }
]

const lyokoSidebar = [
  {
    text: 'Code Lyoko UHC',
    items: [
      { text: 'Présentation', link: '/code-lyoko-uhc/' },
      { text: 'Description', link: '/code-lyoko-uhc/descriptions-code-lyoko-uhc' }
    ]
  },
  {
    text: 'Rôles',
    link: '/code-lyoko-uhc/role/',
    collapsed: false,
    items: [
      { text: 'Jérémie Belpois', link: '/code-lyoko-uhc/role/jeremie-belpois' },
      { text: 'Aelita Stones', link: '/code-lyoko-uhc/role/aelita-stones' },
      { text: 'Yumi Ishiyama', link: '/code-lyoko-uhc/role/yumi-ishiyama' },
      { text: 'Ulrich Stern', link: '/code-lyoko-uhc/role/ulrich-stern' },
      { text: 'Odd Della Robbia', link: '/code-lyoko-uhc/role/odd-della-robbia' },
      { text: 'William Dunbar', link: '/code-lyoko-uhc/role/william-dunbar' },
      {
        text: '👁️ XANA',
        link: '/code-lyoko-uhc/role/xana/',
        collapsed: true,
        items: [
          { text: 'Kankrelats', link: '/code-lyoko-uhc/role/xana/kankrelats' },
          { text: 'Frelions', link: '/code-lyoko-uhc/role/xana/frelions' },
          { text: 'Tarentules', link: '/code-lyoko-uhc/role/xana/tarentules' },
          { text: 'Bloks', link: '/code-lyoko-uhc/role/xana/bloks' },
          { text: 'Krabes', link: '/code-lyoko-uhc/role/xana/krabes' },
          { text: 'Rampants', link: '/code-lyoko-uhc/role/xana/rampants' },
          { text: 'Mantas', link: '/code-lyoko-uhc/role/xana/mantas' },
          { text: 'Mégatanks', link: '/code-lyoko-uhc/role/xana/megatanks' },
          { text: 'Kolosse', link: '/code-lyoko-uhc/role/xana/kolosse' },
          { text: 'Clone Polymorphe', link: '/code-lyoko-uhc/role/xana/clone-polymorphe' },
          { text: 'Méduse', link: '/code-lyoko-uhc/role/xana/meduse' },
          { text: 'Kalamar', link: '/code-lyoko-uhc/role/xana/kalamar' }
        ]
      }
    ]
  },
  {
    text: '✨ Spécial',
    link: '/code-lyoko-uhc/special/',
    collapsed: false,
    items: [
      { text: 'Skidbladnir 🚀', link: '/code-lyoko-uhc/special/skidbladnir' },
      { text: 'Vide numérique 🔢', link: '/code-lyoko-uhc/special/vide-numerique' },
      { text: 'Tour 🗼', link: '/code-lyoko-uhc/special/tour' }
    ]
  },
  {
    text: '🎒 Items',
    link: '/code-lyoko-uhc/item/',
    collapsed: false,
    items: [
      { text: "Aile d'Aelita", link: '/code-lyoko-uhc/item/aile-daelita' },
      { text: "Triplicata d'Ulrich", link: '/code-lyoko-uhc/item/triplicata-dulrich' },
      { text: 'Smoke de William', link: '/code-lyoko-uhc/item/smoke-de-william' },
      { text: 'Overboard de Odd', link: '/code-lyoko-uhc/item/overboard-de-odd' }
    ]
  }
]

export default defineConfig({
  title: 'Nath UHC',
  description: 'Documentation des modes de jeu UHC de Nath : DC UHC et Code Lyoko UHC.',
  lang: 'fr-FR',
  base: process.env.BASE_URL || '/',
  cleanUrls: true,
  appearance: 'dark',
  head: [['link', { rel: 'icon', href: '/favicon.svg' }]],

  themeConfig: {
    logo: '/logo.svg',
    siteTitle: 'Nath UHC',

    nav: [
      { text: 'Accueil', link: '/' },
      { text: '⚠️ Règlement', link: '/reglement/', activeMatch: '/reglement/' },
      {
        text: '🎮 Modes de jeu',
        activeMatch: '/(dc-uhc|code-lyoko-uhc|taupe-gun|switch-the-patrick)/',
        items: [
          { text: 'DC UHC', link: '/dc-uhc/' },
          { text: 'Code Lyoko UHC', link: '/code-lyoko-uhc/' },
          { text: 'Taupe Gun', link: '/taupe-gun/' },
          { text: 'Switch the Patrick', link: '/switch-the-patrick/' }
        ]
      },
      {
        text: '🧰 Outils',
        activeMatch: '/outils/',
        items: [
          { text: 'Fonctionnalités et commandes', link: '/outils/commandes' },
          { text: 'Télécharger et configurer Mumble', link: '/outils/mumble' }
        ]
      }
    ],

    socialLinks: [
      { icon: 'discord', link: 'https://discord.gg/Tg45g29APx' }
    ],

    sidebar: {
      '/dc-uhc/': dcSidebar,
      '/code-lyoko-uhc/': lyokoSidebar,
      '/outils/': [
        {
          text: '🧰 Outils',
          link: '/outils/',
          items: [
            { text: 'Présentation', link: '/outils/' },
            { text: 'Fonctionnalités et commandes', link: '/outils/commandes' },
            { text: 'Télécharger et configurer Mumble', link: '/outils/mumble' }
          ]
        }
      ]
    },

    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: 'Rechercher', buttonAriaLabel: 'Rechercher' },
          modal: {
            noResultsText: 'Aucun résultat pour',
            resetButtonTitle: 'Effacer la recherche',
            footer: { selectText: 'sélectionner', navigateText: 'naviguer', closeText: 'fermer' }
          }
        }
      }
    },

    outline: { label: 'Sur cette page', level: [2, 3] },
    docFooter: { prev: 'Page précédente', next: 'Page suivante' },
    darkModeSwitchLabel: 'Apparence',
    sidebarMenuLabel: 'Menu',
    returnToTopLabel: 'Retour en haut',
    langMenuLabel: 'Changer de langue',

    footer: {
      message: 'Modes de jeu créés par Nath (DC UHC) et NathGaming & Killian (Code Lyoko UHC).',
      copyright: 'Site non officiel. Les noms et univers appartiennent à leurs ayants droit.'
    }
  }
})
