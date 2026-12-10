/**
 * Everything you edit to change what the site SAYS lives here or in src/content/.
 * Layout code never holds copy, so you never need to touch components to change text.
 *
 * Values in [BRACKETS] are placeholders: fill them in before you publish.
 * Links and file paths here are written from the site root ("/systems/", "/cv/x.pdf");
 * the site's address and sub-folder are set once in astro.config.mjs.
 * An empty string ('') hides that item.
 */

export type HomeSectionId = 'hero' | 'skills' | 'systems' | 'articles' | 'studios' | 'cv' | 'contact';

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
  /** Max items for list sections (systems, articles). */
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
    { label: 'Articles', href: '/articles/' },
    { label: 'Studios', href: '/#studios' },
    { label: 'CV', href: '/#cv' },
    { label: 'Contact', href: '/#contact' },
  ],

  // ── Home: hero ─────────────────────────────────────────────
  hero: {
    eyebrow: 'Programming Lead · UE5 / C++',
    headline: 'Gameplay systems designers can bend.',
    intro:
      'Abilities, predicted movement, multiplayer networking and gameplay UI for action games. Each system below has a video breakdown, and the hard problems get their own write-up.',
    primaryButton: { label: 'Watch showreel', href: '#reel' },
    secondaryButton: { label: 'Read articles', href: '/articles/' },
    showreel: {
      /** The YouTube video ID (the part after watch?v=). Empty = placeholder frame. */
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
      // logo: a file in public/studios/ (png/svg/webp). Empty = initials box.
      { name: 'Kiagu Studios', role: 'Programming Lead', logo: 'Kiagu', url: 'https://www.kiagu.com/' },
      { name: 'REKT Games', role: 'Senior Gameplay Programmer', logo: 'Rekt', url: 'https://rektgames.io/' },
      { name: 'Wicked Games AG', role: 'Gameplay Programmer', logo: 'Wicked', url: 'https://store.steampowered.com/search/?developer=Wicked%20Games%20AG' },
    ],
    genresLabel: 'GENRES >',
    genres: ['roguelike', 'battle royale', 'F1 racing', 'anime action RPG'],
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
    discord: { value: '[DISCORD HANDLE]', url: 'https://discord.com/users/ahmad.ak' }, // e.g. https://discord.com/users/ahmad.ak
    linkedin: { value: '[LINKEDIN NAME]', url: 'https://www.linkedin.com/in/ahmad-abdelkarim-0a130817b/' }, // e.g. https://www.linkedin.com/in/<you>
    email: { value: 'ahmadak289@gmail.com' },
    phone: { value: '+96171351466' }, // e.g. +961 …
    freelanceLine: 'Also open to freelance work on gameplay systems, multiplayer and UI.',
  },

  // ── Home: section order, labels, on/off ────────────────────
  // Reorder this list to reorder the home page.
  home: {
    sections: [
      { id: 'hero', enabled: true },
      { id: 'skills', enabled: true },
      { id: 'systems', enabled: true, label: 'SYSTEMS', title: 'Featured systems', numbered: true, limit: 3 },
      { id: 'articles', enabled: true, label: 'ARTICLES', title: 'Problems solved & research', numbered: true, limit: 5 },
      { id: 'studios', enabled: true, label: 'STUDIOS', title: "Studios I've worked with", numbered: true },
      { id: 'cv', enabled: true, label: 'CV', title: 'Résumé', numbered: true },
      { id: 'contact', enabled: true, label: 'CONTACT', title: "Let's talk", numbered: true },
    ] satisfies HomeSection[],
  },

  // ── Page titles for the list pages ─────────────────────────
  pages: {
    systems: { label: 'SYSTEMS', title: 'Systems', intro: 'Every system has a video breakdown. Filter by area.' },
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
