/**
 * Everything you edit to change what the site SAYS lives here or in src/content/.
 * Layout code never holds copy, so you never need to touch components to change text.
 *
 * Values in [BRACKETS] are placeholders: fill them in before you publish.
 * Links and file paths here are written from the site root ("/systems/", "/cv/x.pdf");
 * the site's address and sub-folder are set once in astro.config.mjs.
 * An empty string ('') hides that item.
 */

export type HomeSectionId = 'hero' | 'skills' | 'systems' | 'games' | 'articles' | 'studios' | 'cv' | 'contact';

export interface HomeSection {
  id: HomeSectionId;
  /** Turn the whole section on or off. */
  enabled: boolean;
  /** Small mono label above the title, e.g. "SYSTEMS" → "01 // SYSTEMS". */
  label?: string;
  /** Big section title. */
  title?: string;
  /** Show the "01 //" counter before the label. */
  numbered?: boolean;
  /** Max items for list sections (systems, games, articles). */
  limit?: number;
}

export const site = {
  // ── Identity ───────────────────────────────────────────────
  name: 'Ahmad Abdelkarim',
  initials: 'AK',
  /** Used for <title>, link previews (LinkedIn, Discord) and search engines. */
  description:
    'Ahmad Abdelkarim, Programming Lead. Gameplay systems for multiplayer action games in Unreal Engine 5 and C++: abilities, predicted movement, networking and gameplay UI.',
  language: 'en',
  /** Picture shown when a link to the site is shared (LinkedIn, Discord, X). 1200×630, in public/.
   *  Pages with their own picture (a system's video thumbnail, a game's cover) use that instead. */
  ogImage: '/og.png',
  ogImageAlt: 'Ahmad Abdelkarim, Programming Lead: gameplay systems designers can bend.',

  // ── Theme ──────────────────────────────────────────────────
  theme: {
    /** Main accent: buttons, labels, links. Mockup options: #5CE1E6, #FFB547, #B9A2FF, #7CF29A */
    accent: '#5CE1E6',
    /** Second accent for highlights (REEL badge, Research tag, list numbers). */
    highlight: '#FF5C8A',
  },

  // ── Top navigation ─────────────────────────────────────────
  nav: [
    { label: 'Systems', href: '/systems/' },
    { label: 'Games', href: '/games/' },
    { label: 'Articles', href: '/articles/' },
    { label: 'Studios', href: '/#studios' },
    { label: 'Contact', href: '/#contact' },
  ],

  /** Button at the right of the top menu. Empty href = open the CV PDF (cv.pdf below) in a new tab;
   *  it hides itself until the PDF exists. Empty label = no button. */
  headerButton: { label: 'Resume', href: '' },

  // ── Home: hero ─────────────────────────────────────────────
  hero: {
    eyebrow: 'Programming Lead · UE5 / C++',
    headline: 'Gameplay systems designers can bend.',
    intro:
      'Abilities, predicted movement, multiplayer networking and gameplay UI for action games. Each system below has a video breakdown, and the hard problems get their own write-up.',
    primaryButton: { label: 'Watch showreel', href: '#reel' },
    secondaryButton: { label: 'Read articles', href: '/articles/' },
    showreel: {
      /** The YouTube video ID (the part after watch?v=).
       *  Empty = the reel frame and the "Watch showreel" button are hidden and the intro uses the full width. */
      youtubeId: '',
      title: 'Showreel',
      badge: 'REEL',
      /** Optional custom thumbnail in public/, e.g. '/media/showreel.jpg'. Empty = YouTube's own. */
      thumbnail: '',
    },
  },

  // ── Home: skills strip ─────────────────────────────────────
  skills: {
    label: 'CORE_STACK >',
    items: [
      'GAS internals',
      'Predicted CMC movement modes',
      'Lyra architecture',
      'Multiplayer networking',
      'Gameplay UI',
      'Animation programming',
    ],
  },

  // ── Home: studios ──────────────────────────────────────────
  studios: {
    items: [
      // id: what games use in `studio:` (lower case, no spaces). Don't change it once games use it.
      // logo: a file name in public/studios/ without the extension ('Kiagu' finds Kiagu.jpg / .png / .svg / .webp),
      //       or a full path like '/media/logo.png'. Empty = initials box.
      { id: 'kiagu', name: 'Kiagu Studios', role: 'Programming Lead', logo: 'Kiagu', url: 'https://www.kiagu.com/' },
      { id: 'rekt', name: 'REKT Studios', role: 'Senior Gameplay Programmer', logo: 'Rekt', url: 'https://rektgames.io/' }, // REKT Studios = the company; REKT Games (rektgames.io) = its games
      { id: 'wicked', name: 'Wicked Games AG', role: 'Gameplay Programmer', logo: 'Wicked', url: 'https://store.steampowered.com/search/?developer=Wicked%20Games%20AG' },
    ],
    genresLabel: 'GENRES >',
    genres: ['roguelike', 'arena shooter', 'F1 racing', 'card game', 'anime action RPG'],
  },

  // ── Home: CV ───────────────────────────────────────────────
  cv: {
    /** Put your PDF at public/cv/ with this name. The section hides itself on the live site until the file exists. */
    pdf: '/cv/Ahmad-Abdelkarim-CV.pdf',
    /** Image of page 1 shown as the preview (png/jpg/webp). Optional. */
    preview: '/cv/cv-preview.png',
    text: 'Read it right here, page by page, or grab the PDF.',
    downloadLabel: 'Download PDF',
    viewLabel: 'View full screen',
  },

  // ── Home: contact ──────────────────────────────────────────
  contact: {
    // url: where clicking goes. value: what is shown. Empty value hides the card.
    // Discord profile links need your numeric user ID (Discord: Settings › Advanced › Developer Mode, then right-click yourself › Copy User ID):
    // https://discord.com/users/<that number>. A username in the link doesn't open.
    discord: { value: 'ahmad.ak', url: 'https://discord.com/users/705831837469245521' },
    linkedin: { value: 'Ahmad Abdelkarim', url: 'https://www.linkedin.com/in/ahmad-abdelkarim-0a130817b/' },
    email: { value: 'ahmadak289@gmail.com' },
    phone: { value: '+961 71 351 466' }, // shown as written; the call link ignores the spaces
    freelanceLine: 'Also open to freelance work on gameplay systems, multiplayer and UI.',
  },

  // ── Home: section order, labels, on/off ────────────────────
  // Reorder this list to reorder the home page.
  home: {
    sections: [
      { id: 'hero', enabled: true },
      { id: 'skills', enabled: true },
      { id: 'systems', enabled: true, label: 'SYSTEMS', title: 'Featured systems', numbered: true, limit: 3 },
      { id: 'studios', enabled: true, label: 'STUDIOS', title: "Studios I've worked with", numbered: true },
      { id: 'games', enabled: true, label: 'GAMES', title: "Games I've worked on", numbered: true, limit: 6 },
      { id: 'articles', enabled: true, label: 'ARTICLES', title: 'Problems solved & research', numbered: true, limit: 5 },
      // CV preview section: off. The Resume button in the top bar opens the PDF instead.
      { id: 'cv', enabled: false, label: 'CV', title: 'Résumé', numbered: true },
      { id: 'contact', enabled: true, label: 'CONTACT', title: "Let's talk", numbered: true },
    ] satisfies HomeSection[],
  },

  // ── Page titles for the list pages ─────────────────────────
  pages: {
    systems: { label: 'SYSTEMS', title: 'Systems', intro: 'Every system has a video breakdown. Filter by area.' },
    games: { label: 'GAMES', title: "Games I've worked on", intro: 'Studio titles and client projects, from early access to the ones that never made it out.' },
    articles: { label: 'ARTICLES', title: 'Articles', intro: 'Deep dives into problems I solved, research on advanced topics, and tutorials.' },
  },

  // ── Feature toggles ────────────────────────────────────────
  features: {
    /** Dot-grid background. */
    dotGrid: true,
    /** Bracket corners around the big video frames. */
    hudCorners: true,
    /** Tag / type filter buttons on lists. */
    filters: true,
    /** Play a system's short `preview` loop when hovering its card. */
    hoverPreviews: true,
    /** Pages for games marked `page: true`. Off = every game is a card only. */
    gamePages: true,
    /** "On this page" list on articles. */
    toc: true,
    /** "N min read" on articles. */
    readingTime: true,
    /** Copy button on code blocks. */
    codeCopy: true,
    /** Draw ```mermaid blocks as diagrams. */
    mermaid: true,
    /** Previous / next within an article series. */
    seriesNav: true,
    /** RSS feed at /rss.xml. */
    rss: true,
    /** Show draft entries while running `npm run dev`. Drafts never appear on the live site. */
    draftsInDev: true,
    /** Comments under articles via GitHub Discussions (giscus.app gives you these values). */
    comments: {
      enabled: false,
      repo: '', // 'ahmadkarim-dev/AhmadKarim.github.io'
      repoId: '',
      category: '',
      categoryId: '',
    },
  },

  footer: {
    copyright: `© ${new Date().getFullYear()} Ahmad Abdelkarim`,
    tag: 'BUILD // ahmadkarim-dev.github.io',
  },
};

export type Site = typeof site;
