/*!
 * Vantage Network — store site configuration
 * ------------------------------------------------------------------
 * Every piece of editable content lives here: server info, links, ranks,
 * perks, prices, pixel-art icons, donation URLs, leaderboard and socials.
 * The layout code (js/main.js) only reads from this object.
 *
 * Values marked PLACEHOLDER must be replaced before launch.
 */
window.VANTAGE_CONFIG = {
  /* ----------------------------------------------------------------
   * SERVER INFO
   * -------------------------------------------------------------- */
  server: {
    name: "Vantage",
    fullName: "Vantage Network",
    tagline: "Climb the ranks. Earn your view from the top.",
    heroEyebrow: "Minecraft Network",
    heroSub: "VIP, MVP and Champion are earned through play. Patrons keep the network running.",

    // PLACEHOLDER — replace with your real server address.
    ip: "play.vantage.example",

    // PLACEHOLDER — replace with your real Discord invite.
    discordUrl: "https://discord.gg/YOUR-INVITE",

    // Optional live player count. Leave apiUrl empty ("") to disable and show the fallback.
    // {ip} is replaced with server.ip. mcsrvstat.us supports CORS for browser requests.
    //   Java:    https://api.mcsrvstat.us/3/{ip}
    //   Bedrock: https://api.mcsrvstat.us/bedrock/3/{ip}
    status: {
      // Live status is OFF until you set your real IP. Set enabled: true to query apiUrl.
      enabled: false,
      apiUrl: "https://api.mcsrvstat.us/bedrock/3/{ip}",
      refreshSeconds: 120,
      onlineLabel: "Server online",
      offlineLabel: "Server offline",
      unknownLabel: "Status unavailable",
      playersSuffix: "players online"
    },

    // Shown in the browser tab and search results.
    metaTitle: "Vantage Network — Ranks, Patrons & Community",
    metaDescription: "The official Vantage Network store: earn VIP, MVP and Champion, support the server as a Patron, and see who tops the leaderboards."
  },

  /* ----------------------------------------------------------------
   * NAVIGATION (labels + anchors)
   * -------------------------------------------------------------- */
  nav: [
    { label: "Ranks", href: "#ranks" },
    { label: "Patron", href: "#patron" },
    { label: "Community Manager", href: "#community-manager" },
    { label: "Leaderboard", href: "#leaderboard" }
  ],

  /* ----------------------------------------------------------------
   * CURRENCIES — the toggle switches every price on the page.
   * -------------------------------------------------------------- */
  currencies: {
    default: "USD",
    storageKey: "vantage-currency",
    list: [
      { code: "USD", symbol: "$", label: "USD" },
      { code: "EUR", symbol: "€", label: "EUR" },
      { code: "GBP", symbol: "£", label: "GBP" }
    ]
  },

  /* ----------------------------------------------------------------
   * PIXEL-ART ICONS — 8x8 matrices.
   * Each string is one row of 8 characters. "." = transparent.
   * Any other character is looked up in that icon's palette.
   * Rendered as inline SVG with crisp edges, so it stays sharp at any size.
   * -------------------------------------------------------------- */
  icons: {
    vip: {
      palette: { o: "#0b2a5c", d: "#1d4fa3", b: "#2f7fe6", l: "#6fb6ff", w: "#e6f4ff" },
      matrix: [
        "........",
        ".oooooo.",
        "olbbbbdo",
        "olbwwbdo",
        "olbbbbdo",
        ".obbbdo.",
        "..obdo..",
        "...oo..."
      ]
    },
    mvp: {
      palette: { o: "#2a0f4d", p: "#7b3fd1", m: "#a86bf0", g: "#f2c14e", y: "#ffe9a3", w: "#ffffff" },
      matrix: [
        "........",
        "g..gg..g",
        "gg.gg.gg",
        "gggggggg",
        "gppwwppg",
        "gppppppg",
        ".gggggg.",
        "........"
      ]
    },
    champion: {
      palette: { o: "#5a1208", r: "#d8321c", f: "#ff5a2a", a: "#ff8c2e", y: "#ffd166", w: "#fff3c4" },
      matrix: [
        "........",
        "oo....oo",
        "oro..oro",
        ".orffro.",
        ".ofyyfo.",
        "..oyyo..",
        ".oooooo.",
        "..oooo.."
      ]
    },
    patron1: {
      palette: { d: "#155c2c", g: "#35b85a", l: "#7bea96", s: "#2e8b46" },
      matrix: [
        "........",
        ".dd..dd.",
        "dlgdglgd",
        "dggddggd",
        ".dggggd.",
        "dggddggd",
        "dlgdglgd",
        ".dd.sdd."
      ]
    },
    patron2: {
      palette: { d: "#155c2c", g: "#35b85a", l: "#7bea96", s: "#2e8b46", y: "#ffd24a", Y: "#fff1a8" },
      matrix: [
        "........",
        ".dd..dd.",
        "dYgdglgd",
        "dggddgyd",
        ".dgyggd.",
        "dygddggd",
        "dlgdYlgd",
        ".dd.sdd."
      ]
    },
    patron3: {
      palette: { d: "#8a5a00", g: "#f2b824", l: "#ffe27a", s: "#b8860b", w: "#fff8d6" },
      matrix: [
        "........",
        ".dd..dd.",
        "dlgdglgd",
        "dgwddggd",
        ".dggggd.",
        "dggddgwd",
        "dlgdglgd",
        ".dd.sdd."
      ]
    },
    communityManager: {
      palette: { o: "#3b0a4f", p: "#ff4fd8", v: "#9b6bff", m: "#d66bff", w: "#ffffff", c: "#7df9ff", y: "#ffd76a" },
      matrix: [
        "........",
        "...o....",
        "..opo..y",
        "oopmpoy.",
        "opwwwpo.",
        "oovmvoy.",
        ".ovvo..y",
        "..oo...."
      ]
    },
    logo: {
      palette: { o: "#0b1a3a", b: "#3d8bff", l: "#8fd0ff", w: "#ffffff", p: "#b57bff" },
      matrix: [
        "oo....oo",
        "obo..obo",
        "olbooblo",
        ".olbblo.",
        ".olwwlo.",
        "..oppo..",
        "...oo...",
        "........"
      ]
    }
  },

  /* ----------------------------------------------------------------
   * EARNED RANKS — shown in ascending order.
   * price: null means "earn it" (label from earnLabel).
   * To sell a rank instead, set price: { USD: 5, EUR: 4.5, GBP: 4 }.
   * NOTE: Minecraft's usage guidelines restrict selling gameplay
   * advantages; keep paid perks cosmetic / hub-only.
   * -------------------------------------------------------------- */
  ranksSection: {
    eyebrow: "The earned ladder",
    title: "Ranks you earn by playing",
    intro: "No shortcuts. Every rank below is unlocked through play, and each one keeps everything from the ranks before it."
  },
  ranks: [
    {
      id: "vip",
      name: "VIP",
      icon: "vip",
      tierLabel: "Tier I",
      grind: "1–2 weeks",
      tagline: "Your first step up.",
      accent: "#4da3ff",
      accent2: "#8fd0ff",
      price: null,
      earnLabel: "Earn it by playing",
      perks: [
        "Solid name colours",
        "Bold name style",
        "Tier 1 chat tags",
        "Particle kill effects",
        "Tier 1 join messages",
        "Hub speed",
        "3 kit editor slots"
      ]
    },
    {
      id: "mvp",
      name: "MVP",
      icon: "mvp",
      tierLabel: "Tier II",
      grind: "~1 month",
      tagline: "Stand out in every lobby.",
      accent: "#a86bf0",
      accent2: "#f2c14e",
      price: null,
      earnLabel: "Earn it by playing",
      perks: [
        "Everything in VIP",
        "Gradient & animated name colours",
        "All name styles",
        "Chat colours & gradients",
        "Tier 2 chat tags",
        "Tier 1 hub trails",
        "Lightning kill effect",
        "Hub double-jump",
        "Priority queue",
        "5 kit editor slots"
      ]
    },
    {
      id: "champion",
      name: "Champion",
      icon: "champion",
      tierLabel: "Tier III",
      grind: "2–3 months",
      tagline: "Proven at the top of the ladder.",
      accent: "#ff5a3c",
      accent2: "#ffb347",
      price: null,
      earnLabel: "Earn it by playing",
      perks: [
        "Everything in MVP",
        "Custom prefix & suffix tags",
        "All hub trails",
        "Firework kill effect",
        "Hub join fireworks",
        "Hub /fly",
        "/nick",
        "8 kit editor slots"
      ]
    }
  ],

  /* ----------------------------------------------------------------
   * PATRON TIERS — the supporter tier above Champion.
   * -------------------------------------------------------------- */
  patronSection: {
    eyebrow: "Above Champion · Supporter tier",
    title: "Become a Patron",
    intro: "Patrons fund the servers, events and development behind Vantage. A Patron tier sits alongside your earned rank and never replaces it.",
    note: "Patron perks are cosmetic and hub-only.",
    buttonLabel: "Become a {name}",
    currencyLabel: "Currency"
  },
  patrons: [
    {
      id: "patron1",
      name: "Patron 1",
      short: "I",
      icon: "patron1",
      accent: "#3ecf6a",
      accent2: "#8ff0a8",
      price: { USD: 50, EUR: 45, GBP: 40 },
      // PLACEHOLDER — link to this tier's checkout page (Tebex, PayPal, etc.)
      donateUrl: "https://YOUR-STORE.example/patron-1",
      perks: [
        "Green 4-leaf clover tag",
        "Solid name colours & bold style",
        "Tier 1 chat tags",
        "Hub speed",
        "Cosmetic unlocks up to VIP level"
      ]
    },
    {
      id: "patron2",
      name: "Patron 2",
      short: "II",
      icon: "patron2",
      accent: "#5fd36f",
      accent2: "#ffd24a",
      featured: true,
      price: { USD: 100, EUR: 90, GBP: 80 },
      // PLACEHOLDER
      donateUrl: "https://YOUR-STORE.example/patron-2",
      perks: [
        "Everything in Patron 1",
        "Green clover with golden specks",
        "Green-to-gold gradient name",
        "Chat colours",
        "Tier 1 hub trails",
        "Hub double-jump",
        "Cosmetic unlocks up to MVP level"
      ]
    },
    {
      id: "patron3",
      name: "Patron 3",
      short: "III",
      icon: "patron3",
      accent: "#f2b824",
      accent2: "#fff1a8",
      price: { USD: 150, EUR: 135, GBP: 120 },
      // PLACEHOLDER
      donateUrl: "https://YOUR-STORE.example/patron-3",
      perks: [
        "Everything in Patron 2",
        "Golden clover tag",
        "Gold gradient name",
        "All cosmetics unlocked",
        "Hub /fly",
        "/nick & coloured nicknames",
        "Custom prefix & suffix tags"
      ]
    }
  ],

  /* ----------------------------------------------------------------
   * COMMUNITY MANAGER — showcase only, never purchasable.
   * -------------------------------------------------------------- */
  communityManager: {
    eyebrow: "The summit",
    title: "Community Manager",
    icon: "communityManager",
    accent: "#ff4fd8",
    accent2: "#8b6bff",
    framing: "Not for sale. Never will be.",
    description: "The Community Manager rank is the highest honour in the Vantage community. It recognises the people who keep the network welcoming, run events and look after players — the view from the very top of the climb.",
    highlights: [
      { label: "How to get it", value: "Appointed for dedication to the community" },
      { label: "Purchasable", value: "No — earned through trust" },
      { label: "Signature", value: "Pink-to-violet gradient prefix" }
    ],
    perks: [
      "Exclusive Community Manager prefix",
      "All cosmetics unlocked",
      "A place on the staff team"
    ],
    ctaLabel: "Meet the community on Discord"
  },

  /* ----------------------------------------------------------------
   * LEADERBOARD
   * Sample data only. Set liveUrl to a JSON endpoint to replace it.
   * Expected live JSON shape:
   * {
   *   "kills": [ { "name": "Player", "value": 1234 }, ... ],
   *   "wins":  [ { "name": "Player", "value": 321 }, ... ]
   * }
   * -------------------------------------------------------------- */
  leaderboard: {
    eyebrow: "Hall of fame",
    title: "Top of the network",
    intro: "The players leading the charge across Vantage.",
    liveUrl: "",
    isSample: true,
    sampleLabel: "Sample data — not live stats",
    rows: 8,
    tabs: [
      { id: "kills", label: "Kills", unit: "kills" },
      { id: "wins", label: "Wins", unit: "wins" }
    ],
    data: {
      kills: [
        { name: "SamplePlayer01", value: 4820 },
        { name: "SamplePlayer02", value: 4510 },
        { name: "SamplePlayer03", value: 3995 },
        { name: "SamplePlayer04", value: 3720 },
        { name: "SamplePlayer05", value: 3410 },
        { name: "SamplePlayer06", value: 3105 },
        { name: "SamplePlayer07", value: 2870 },
        { name: "SamplePlayer08", value: 2540 }
      ],
      wins: [
        { name: "SamplePlayer03", value: 1310 },
        { name: "SamplePlayer01", value: 1244 },
        { name: "SamplePlayer05", value: 1102 },
        { name: "SamplePlayer02", value: 1067 },
        { name: "SamplePlayer07", value: 940 },
        { name: "SamplePlayer04", value: 905 },
        { name: "SamplePlayer06", value: 812 },
        { name: "SamplePlayer08", value: 760 }
      ]
    }
  },

  /* ----------------------------------------------------------------
   * FOOTER & SOCIALS
   * Leave a social url as "" to hide it.
   * -------------------------------------------------------------- */
  footer: {
    heading: "Join the climb",
    text: "Hop on, meet the community and start earning your rank today.",
    discordLabel: "Join our Discord",
    copyLabel: "Copy IP",
    copiedLabel: "Copied!",
    legal: "Vantage Network is not affiliated with Mojang or Microsoft.",
    copyright: "© {year} Vantage Network"
  },
  socials: [
    // PLACEHOLDERS — replace or set to "" to hide.
    { id: "discord", label: "Discord", url: "https://discord.gg/YOUR-INVITE" },
    { id: "youtube", label: "YouTube", url: "https://youtube.com/@YOUR-CHANNEL" },
    { id: "tiktok", label: "TikTok", url: "https://tiktok.com/@YOUR-HANDLE" },
    { id: "x", label: "X", url: "https://x.com/YOUR-HANDLE" }
  ]
};
