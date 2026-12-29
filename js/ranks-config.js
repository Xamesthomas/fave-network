/*!
 * Fave Network — store site configuration
 * ------------------------------------------------------------------
 * Every piece of editable content lives here: server info, links, ranks,
 * perks, prices, pixel-art icons, donation URLs, leaderboard and socials.
 * The layout code (js/main.js) only reads from this object.
 *
 * Values marked PLACEHOLDER must be replaced before launch.
 */
window.FAVE_CONFIG = {
  /* ----------------------------------------------------------------
   * SERVER INFO
   * -------------------------------------------------------------- */
  server: {
    name: "Fave",
    fullName: "Fave Network",
    // Hero wordmark lines, drawn in the pixel display font with the original logo colours.
    wordmarkLines: ["Fave", "Network"],
    tagline: "Climb the ranks. Earn your view from the top.",
    heroEyebrow: "Minecraft Network",
    heroSub: "VIP, MVP and Champion are earned through play. Patrons keep the network running.",

    // PLACEHOLDER — replace with your real server address.
    ip: "play.example.invalid",

    // PLACEHOLDER — replace with your real Discord invite.
    discordUrl: "https://discord.gg/YOUR-INVITE",

    // Optional Discord server widget. Set guildId and enable the widget in Discord (Server Settings > Widget).
    discord: {
      guildId: ""
    },

    // Optional live player count. Leave apiUrl empty ("") to disable and show the fallback.
    // {ip} is replaced with server.ip. mcsrvstat.us supports CORS for browser requests.
    //   Java:    https://api.mcsrvstat.us/3/{ip}
    //   Bedrock: https://api.mcsrvstat.us/bedrock/3/{ip}
    // LIVE SERVER STATUS — see README "Live server status" for the full contract.
    // Source priority:
    //   1. status.endpoint — JSON URL exposed by the server project (must send CORS headers).
    //      Expected response:
    //      { "online": true, "players": { "online": 42, "max": 200 },
    //        "services": [ { "id": "mc", "name": "Minecraft Server", "online": true },
    //                      { "id": "bot-main", "name": "Fave Bot", "online": true, "latencyMs": 80 } ],
    //        "updatedAt": "2026-01-01T12:00:00Z" }
    //   2. Fallback: status.fallbackApiUrl with {ip}, used only when server.ip is not a placeholder.
    //   3. Otherwise the site shows "Status unavailable". It never shows made-up numbers.
    // Add ?statusMock=1 to any page URL to load status.mockUrl (sample data, labelled as sample).
    status: {
      endpoint: "",
      fallbackApiUrl: "https://api.mcsrvstat.us/bedrock/3/{ip}",
      mockUrl: "assets/status-example.json",
      refreshSeconds: 30,
      timeoutMs: 5000,
      unavailableLabel: "Status unavailable",
      // Services panel. Used when the endpoint does not return "services".
      // healthUrl optional: a URL that returns a 2xx status when the service is up (must allow CORS).
      services: [
        { id: "mc", name: "Minecraft Server" },
        { id: "bot-main", name: "Fave Bot" },
        { id: "bot-community", name: "Community Bot" }
      ]
    },

    // Shown in the browser tab and search results.
    metaTitle: "Fave Network — Ranks, Patrons & Community",
    metaDescription: "The official Fave Network store: earn VIP, MVP and Champion, support the server as a Patron, and see who tops the leaderboards."
  },

  /* ----------------------------------------------------------------
   * NAVIGATION (labels + anchors)
   * -------------------------------------------------------------- */
  nav: [
    { id: "home", label: "Home", href: "index.html" },
    { id: "ranks", label: "Ranks", href: "ranks.html" },
    { id: "patron", label: "Patron", href: "patron.html" },
    { id: "community", label: "Community", href: "community.html" },
    { id: "cm", label: "Community Manager", href: "community-manager.html" },
    { id: "leaderboards", label: "Leaderboards", href: "leaderboards.html" },
    { id: "practice", label: "Practice Bots", href: "practice.html" },
    { id: "store", label: "Store", href: "store.html" },
    { id: "cosmetics", label: "Cosmetics", href: "cosmetics.html" },
    { id: "faq", label: "FAQ", href: "faq.html" },
    { id: "status", label: "Status", href: "status.html" },
    { id: "legal", label: "Legal", href: "legal.html" }
  ],
  // On medium desktop widths the items listed here move into a "More" dropdown so the nav never overflows.
  navMore: ["community", "cm", "leaderboards", "practice", "cosmetics", "status", "faq", "legal"],

  /* ----------------------------------------------------------------
   * CURRENCIES — the toggle switches every price on the page.
   * -------------------------------------------------------------- */
  currencies: {
    default: "USD",
    storageKey: "fave-currency",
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
      palette: { d: "#166e32", g: "#34b45a", "#": "#34b45a", l: "#82e696", s: "#2e8b46" },
      matrix: [
        "d##d##d..d##d##d",
        "#ll####ddll#####",
        "#######dd#######",
        "d#####d..d#####d",
        ".d###d....d###d.",
        "..d#d..d#..d#d..",
        "..d#d..#d..d#d..",
        ".d###d....d###d.",
        "d#####d..d#####d",
        "#######dd#######",
        "#######dd#######",
        "d##d##d..d##d##d",
        ".dd.dd..sddd.dd.",
        "........sd......",
        "........sd......",
        "........ssd....."
      ]
    },
    patron2: {
      palette: { d: "#166e32", "#": "#34b45a", l: "#82e696", s: "#2e8b46", y: "#f5c43c" },
      matrix: [
        "y##d##y..y##d##y",
        "#ll####ddll#####",
        "#######dd#######",
        "d#####d..d#####d",
        ".d###d....d###d.",
        "..d#d..d#..d#d..",
        "..d#d..#d..d#d..",
        ".d###d....d###d.",
        "d#####d..d#####d",
        "#######dd#######",
        "#######dd#######",
        "d##d##d..d##d##d",
        ".dd.dd..sddd.dd.",
        "........sd......",
        "........sd......",
        "........ssd....."
      ]
    },
    patron3: {
      palette: { D: "#a87008", G: "#f2b824", L: "#ffe88c", S: "#b8860b" },
      matrix: [
        "DGGDGGD..DGGDGGD",
        "GLLGGGGDDLLGGGGG",
        "GGGGGGGDDGGGGGGG",
        "DGGGGGD..DGGGGGD",
        ".DGGGD....DGGGD.",
        "..DGD..DG..DGD..",
        "..DGD..GD..DGD..",
        ".DGGGD....DGGGD.",
        "DGGGGGD..DGGGGGD",
        "GGGGGGGDDGGGGGGG",
        "GGGGGGGDDGGGGGGG",
        "DGGDGGD..DGGDGGD",
        ".DD.DD..SDDD.DD.",
        "........SD......",
        "........SD......",
        "........SSD....."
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
    store: {
      palette: { o: "#0f4d2a", g: "#2fae5c", l: "#7fe39c", y: "#f2c14e", Y: "#fff1a8", w: "#ffffff", r: "#e8452a" },
      matrix: [
        "........",
        "..oooo..",
        ".o....o.",
        "oooooooo",
        "oglgglgo",
        "ogygglgo",
        "ogygglgo",
        ".oooooo."
      ]
    },

    botCrystal: { palette: { o: "#2a1a5e", p: "#8b5cf6", l: "#c4b5fd", w: "#ffffff", c: "#67e8f9" }, matrix: [
      ".......o", "......oc", "..oo.oc.", ".oppooo.", ".opwpo.c", "oopppo..", "opwlppo.", "ooooooo."] },
    botMace: { palette: { o: "#2b2f3a", g: "#8b95a8", l: "#d5dbe6", b: "#a0714a", d: "#6b4728" }, matrix: [
      ".oooooo.", "oglllggo", "oggggggo", "oggggggo", ".oooooo.", "...bd...", "...bd...", "...bb..."] },
    botSword: { palette: { o: "#1f2a44", s: "#9fb3d1", l: "#e8f0fb", g: "#d9a441", h: "#6b4728" }, matrix: [
      "......oo", ".....olo", "....olo.", ".o.olo..", ".oolo...", "..ogo...", ".oh.o...", "oo......"] },
    botAxe: { palette: { o: "#2b2f3a", s: "#a7b1c2", l: "#e3e8f0", h: "#9a6a3a", d: "#6b4728" }, matrix: [
      "..oooo..", ".osslho.", "osssslho", "osssslho", ".ossdho.", "...odh..", "...dh...", "...dd..."] },
    botUhc: { palette: { o: "#5a1208", r: "#e23a42", l: "#ff8a8a", g: "#f2c14e", w: "#ffffff" }, matrix: [
      "........", ".oo..oo.", "orroorro", "orlrllro", ".orlllro", "..orwro.", "...oro..", "....o..."] },
    botBox: { palette: { o: "#3b2a12", b: "#c8954f", l: "#e6bd7c", d: "#8a6230" }, matrix: [
      "oooooooo", "olllllbo", "olbbbbdo", "olbllbdo", "olbllbdo", "olbbbbdo", "obbbbbdo", "oooooooo"] },
    botBridge: { palette: { o: "#2a3550", b: "#6f8fd6", l: "#a9c1f0", w: "#ffffff" }, matrix: [
      "........", "o......o", "oo....oo", "obo..obo", "obbwwbbo", "obbbbbbo", "o.o..o.o", "o.o..o.o"] },
    botDojo: { palette: { o: "#3a0d0d", r: "#d64545", l: "#f08a7a", k: "#1d1d24", w: "#f4f1ea" }, matrix: [
      "...oo...", "..orro..", ".oooooo.", ".owwwwo.", ".owkkwo.", ".owwwwo.", "oowwwwoo", ".oooooo."] },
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
   * adfaves; keep paid perks cosmetic / hub-only.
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
        "Colour your name",
        "Make your name bold",
        "Show a chat tag beside your name",
        "Burst of particles when you land a kill",
        "Arrive in style with a join message",
        "Move faster around the hub",
        "Save up to 3 kits in the kit editor"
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
        "Gradient and animated name colours",
        "Every name style",
        "Colour your chat, including gradients",
        "A higher-tier chat tag",
        "Trails that follow you around the hub",
        "A lightning strike when you land a kill",
        "Double-jump around the hub",
        "Skip ahead in the queue",
        "Save up to 5 kits in the kit editor"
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
        "Your own custom prefix and suffix",
        "Every trail in the hub",
        "Fireworks when you land a kill",
        "Fireworks when you join the hub",
        "Fly in the hub",
        "Choose your own nickname",
        "Save up to 8 kits in the kit editor"
      ]
    }
  ],

  /* ----------------------------------------------------------------
   * PATRON TIERS — the supporter tier above Champion.
   * -------------------------------------------------------------- */
  patronSection: {
    eyebrow: "Above Champion · Supporter tier",
    title: "Become a Patron",
    intro: "Patrons fund the servers, events and development behind Fave. A Patron tier sits alongside your earned rank and never replaces it.",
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
        "Green four-leaf clover tag beside your name",
        "Colour your name and make it bold",
        "Show a chat tag beside your name",
        "Move faster around the hub",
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
        "Green clover with golden highlights",
        "Green-to-gold gradient name",
        "Colour your chat",
        "Trails that follow you around the hub",
        "Double-jump around the hub",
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
        "Every cosmetic unlocked",
        "Fly in the hub",
        "Choose a nickname and colour it",
        "Your own custom prefix and suffix"
      ]
    }
  ],

  /* ----------------------------------------------------------------
   * COMMUNITY MANAGER — showcase only, never purchasable.
   * -------------------------------------------------------------- */
  communityManager: {
    eyebrow: "Staff-adjacent · Earned, never bought",
    title: "Community Manager",
    icon: "communityManager",
    accent: "#d6249f",
    accent2: "#7b4fe0",
    framing: "Not for sale. Never will be.",
    description: "Community Manager is a grindable, staff-adjacent rank for players who go the extra mile for the community. It sits beside the staff team: you help run events, welcome new players and keep the chat friendly — and you earn it through dedication, not donations.",
    highlights: [
      { label: "How to get it", value: "Grind it through community activity, events and helping players" },
      { label: "Purchasable", value: "No — and Patron tiers do not grant it" },
      { label: "Signature", value: "Pink-to-violet gradient prefix" }
    ],
    steps: [
      { title: "Show up", text: "Play regularly, join community events and be a friendly face in chat." },
      { title: "Help out", text: "Welcome new players, answer questions and report problems to staff." },
      { title: "Apply", text: "When applications open, apply on Discord. The team reviews activity and conduct." },
      { title: "Keep it", text: "Community Managers stay active and follow the staff code of conduct." }
    ],
    perks: [
      "Exclusive Community Manager prefix",
      "Every cosmetic unlocked",
      "Work alongside the staff team"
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
    intro: "The players leading the charge across Fave.",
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
    legal: "Fave Network is not affiliated with Mojang or Microsoft.",
    copyright: "© {year} Fave Network"
  },
  socials: [
    // PLACEHOLDERS — replace with your real links. Set a url to "" to hide that link.
    { id: "discord", label: "Discord", url: "https://discord.gg/YOUR-INVITE" },
    { id: "youtube", label: "YouTube", url: "https://youtube.com/@YOUR-CHANNEL" },
    { id: "tiktok", label: "TikTok", url: "https://tiktok.com/@YOUR-HANDLE" }
  ],
  // false (default): placeholder social links stay visible. true: hide any social whose URL still contains a placeholder.
  hidePlaceholderLinks: false,

  /* ----------------------------------------------------------------
   * HOME HERO SLIDER — cycles "Store", "Champion", "Fave Network".
   * icon = key in icons{}. href = relative page link.
   * -------------------------------------------------------------- */
  heroSlider: {
    label: "Featured on Fave",
    intervalMs: 5000,
    slides: [
      { id: "store", icon: "store", kicker: "Support the network", title: "Store", text: "Become a Patron and keep the servers, events and updates coming.", cta: "Visit the store", href: "store.html", accent: "#1f9d55", accent2: "#8fe3a8" },
      { id: "champion", icon: "champion", kicker: "The top of the earned ladder", title: "Champion", text: "Two to three months of play earns fly in the hub, fireworks and your own tags.", cta: "See the ranks", href: "ranks.html", accent: "#e8452a", accent2: "#ffb347" },
      { id: "network", icon: "logo", kicker: "Welcome to", title: "Fave Network", text: "Climb the ranks. Earn your view from the top.", cta: "Explore the network", href: "index.html#explore", accent: "#2f6fe0", accent2: "#a98bff" }
    ]
  },

  /* ----------------------------------------------------------------
   * STORE PAGE
   * -------------------------------------------------------------- */
  store: {
    eyebrow: "Store & donate",
    title: "Support Fave",
    intro: "Patron tiers are the only thing for sale. VIP, MVP and Champion are earned by playing, and Community Manager is earned through the community.",
    note: "Purchases are handled by our payment provider. Digital ranks and Patron tiers are non-refundable — see the Refund Policy."
  },

  /* ----------------------------------------------------------------
   * COSMETIC PREVIEW TOOL
   * -------------------------------------------------------------- */
  cosmetics: {
    eyebrow: "Preview tool",
    title: "Cosmetic preview",
    intro: "Type a Minecraft username to load that player's skin, then try on cosmetics. This is a preview of the in-game cosmetic changer.",
    badge: "Preview of the in-game cosmetic changer",
    // Java lookups: PlayerDB resolves the name (CORS-friendly); the skin comes from mc-heads, then Crafatar.
    javaLookupUrl: "https://playerdb.co/api/player/minecraft/{name}",
    javaSkinUrls: ["https://mc-heads.net/skin/{name}", "https://crafatar.com/skins/{uuid}?default=MHF_Steve&overlay"],
    // Bedrock via Geyser/Floodgate. The Geyser API was returning errors when this was built, so failures fall back to Steve.
    bedrockEnabled: true,
    bedrockXuidUrl: "https://api.geysermc.org/v2/xbox/xuid/{name}",
    bedrockSkinUrl: "https://api.geysermc.org/v2/skin/{xuid}",
    defaultSkin: "assets/skins/steve.png",
    items: [
      { id: "none", name: "None", kind: "none" },
      { id: "santa", name: "Santa hat", kind: "hat", hat: "santa" },
      { id: "party", name: "Party hat", kind: "hat", hat: "party" },
      { id: "crown", name: "Crown", kind: "hat", hat: "crown" },
      { id: "halo", name: "Halo", kind: "hat", hat: "halo" },
      { id: "wings", name: "Wings", kind: "cape", cape: "wings" },
      { id: "cape", name: "Cape", kind: "cape", cape: "royal" }
    ]
  },

  /* ----------------------------------------------------------------
   * LEGAL — placeholders are shown as-is on the policy pages.
   * -------------------------------------------------------------- */
  legal: {
    entity: "[PLACEHOLDER: owner / legal entity name]",
    contactEmail: "[PLACEHOLDER: contact email]",
    jurisdiction: "[PLACEHOLDER: jurisdiction]",
    effectiveDate: "[PLACEHOLDER: effective date]",
    paymentProcessor: "[PLACEHOLDER: payment processor, e.g. Tebex]"
  },

  /* ----------------------------------------------------------------
   * FEATURED CREATORS — Home section + community.html.
   * Set creatorsEnabled to false to hide the showcase everywhere.
   * Each entry: name, handle, url (leave "" to show the card without a link),
   * blurb, and either an original pixel-art avatar matrix OR an image path
   * (image: "assets/creators/name.png") to swap in official art later.
   * Avatars are original generic pixel characters, not likenesses.
   * -------------------------------------------------------------- */
  creatorsEnabled: true,
  creatorsSection: {
    eyebrow: "Community",
    title: "Featured creators",
    intro: "Creators from the Minecraft community, shown with original pixel-art placeholder avatars.",
    linkLabel: "Visit channel"
  },
  creators: [
    { id: "xfave", name: "xfave", handle: "@xFave-Editz", url: "https://www.youtube.com/@xFave-Editz", blurb: "Creator in the Minecraft community",
      image: "", avatar: { palette: { h: "#1d2a4d", H: "#3a4f86", s: "#f1c9a5", S: "#d9a882", c: "#1f3b6e", C: "#16294d", e: "#14203a", o: "#14203a" }, matrix: [
        "................",
        ".....oooooo.....",
        "...oohhhhhhoo...",
        "..ohhhhhhhhhho..",
        "..ohhhhhhhhhho..",
        "..ohHhhhhhhHho..",
        "..ohssssssssho..",
        "..osssssssssso..",
        "..osseesseesso..",
        "..osssssssssso..",
        "..oSsssSSsssSo..",
        "...osssssssso...",
        "....oossssoo....",
        "..ooccccccccoo..",
        ".occcccccccccco.",
        ".oCCCCCCCCCCCCo.",
      ] } },
    { id: "donut", name: "Dr. Donut", handle: "@DrDonutt", url: "https://www.youtube.com/@DrDonutt", blurb: "Creator in the Minecraft community",
      image: "", avatar: { palette: { h: "#8a5a2b", H: "#b07a3e", s: "#f6d3b0", S: "#dcb08a", c: "#2a9d8f", C: "#1f776c", e: "#14203a", o: "#14203a" }, matrix: [
        "................",
        ".....oooooo.....",
        "...oohhhhhhoo...",
        "..ohhhhhhhhhho..",
        "..ohhhhhhhhhho..",
        "..ohHhhhhhhHho..",
        "..ohssssssssho..",
        "..osssssssssso..",
        "..osseesseesso..",
        "..osssssssssso..",
        "..oSsssSSsssSo..",
        "...osssssssso...",
        "....oossssoo....",
        "..ooccccccccoo..",
        ".occcccccccccco.",
        ".oCCCCCCCCCCCCo.",
      ] } },
    { id: "dream", name: "Dream", handle: "@Dream", url: "https://www.youtube.com/@Dream", blurb: "Creator in the Minecraft community",
      image: "", avatar: { palette: { h: "#d9b25a", H: "#f0d48a", s: "#f1c9a5", S: "#d9a882", c: "#3b7a3a", C: "#2b5a2b", e: "#14203a", o: "#14203a" }, matrix: [
        "................",
        ".....oooooo.....",
        "...oohhhhhhoo...",
        "..ohhhhhhhhhho..",
        "..ohhhhhhhhhho..",
        "..ohHhhhhhhHho..",
        "..ohssssssssho..",
        "..osssssssssso..",
        "..osseesseesso..",
        "..osssssssssso..",
        "..oSsssSSsssSo..",
        "...osssssssso...",
        "....oossssoo....",
        "..ooccccccccoo..",
        ".occcccccccccco.",
        ".oCCCCCCCCCCCCo.",
      ] } },
    { id: "wembo", name: "Wembo", handle: "@WemmbuMC", url: "https://www.youtube.com/@WemmbuMC", blurb: "Creator in the Minecraft community",
      image: "", avatar: { palette: { h: "#2b2b33", H: "#4a4a58", s: "#c68a5e", S: "#a56e46", c: "#6d4fe0", C: "#5238b8", e: "#14203a", o: "#14203a" }, matrix: [
        "....o.o..o.o....",
        "....oohhoohho...",
        "...oohhhhhhoo...",
        "..ohhhhhhhhhho..",
        "..ohhhhhhhhhho..",
        "..ohHhhhhhhHho..",
        "..ohssssssssho..",
        "..osssssssssso..",
        "..osseesseesso..",
        "..osssssssssso..",
        "..oSsssSSsssSo..",
        "...osssssssso...",
        "....oossssoo....",
        "..ooccccccccoo..",
        ".occcccccccccco.",
        ".oCCCCCCCCCCCCo.",
      ] } },
    { id: "parrot", name: "Parrot X", handle: "@ParrotX2", url: "https://www.youtube.com/@ParrotX2", blurb: "Creator in the Minecraft community",
      image: "", avatar: { palette: { h: "#c8452d", H: "#e8684c", s: "#f6d3b0", S: "#dcb08a", c: "#e0a526", C: "#b07f14", e: "#14203a", o: "#14203a" }, matrix: [
        "................",
        ".....oooooo.....",
        "...oohhhhhhoo...",
        "..ohhhhhhhhhho..",
        "..ohhhhhhhhhho..",
        "..ohHhhhhhhHho..",
        "..ohssssssssho..",
        "..osssssssssso..",
        "..osseesseesso..",
        "..osssssssssso..",
        "..oSsssSSsssSo..",
        "...osssssssso...",
        "....oossssoo....",
        "..ooccccccccoo..",
        ".occcccccccccco.",
        ".oCCCCCCCCCCCCo.",
      ] } },
    { id: "mrbeast", name: "MrBeast", handle: "@MrBeast", url: "https://www.youtube.com/@MrBeast", blurb: "Creator in the Minecraft community",
      image: "", avatar: { palette: { h: "#5a3a22", H: "#7d5433", s: "#f1c9a5", S: "#d9a882", c: "#2f6fe0", C: "#1f4fae", e: "#14203a", o: "#14203a" }, matrix: [
        "................",
        ".....oooooo.....",
        "...oohhhhhhoo...",
        "..ohhhhhhhhhho..",
        "..ohhhhhhhhhho..",
        "..ohHhhhhhhHho..",
        "..ohssssssssho..",
        "..osssssssssso..",
        "..osseesseesso..",
        "..osssssssssso..",
        "..oSsssSSsssSo..",
        "...osssssssso...",
        "....oossssoo....",
        "..ooccccccccoo..",
        ".occcccccccccco.",
        ".oCCCCCCCCCCCCo.",
      ] } },
  ],

  /* Marquee strip on the Home page (decorative). */
  marquee: ["VIP", "MVP", "Champion", "Patron", "Community Manager", "Bedwars", "Skywars", "Events", "Leaderboards"],

  /* ----------------------------------------------------------------
   * PRACTICE BOTS — practice.html + Home teaser.
   * Copy is descriptive on purpose: no commands or numeric specs.
   * -------------------------------------------------------------- */
  practice: {
    eyebrow: "Training grounds",
    title: "Practice Bots",
    intro: "Warm up against practice bots built for every PvP style. Pick a bot, choose how hard it fights and decide how it behaves.",
    teaserTitle: "Practice Bots",
    teaserText: "Train Crystal, Mace, Sword and more against bots from Easy to God.",
    teaserCta: "Meet the practice bots",
    botsTitle: "Bot types",
    botsIntro: "Eight practice styles, each focused on a different way to fight.",
    bots: [
      { id: "crystal", name: "Crystal", icon: "botCrystal", accent: "#8b5cf6", text: "Practise crystal PvP timing: placing, breaking and reading crystal fights." },
      { id: "mace", name: "Mace", icon: "botMace", accent: "#6b7a99", text: "Train mace combat, including smash attacks from above and spacing." },
      { id: "sword", name: "Sword", icon: "botSword", accent: "#3b7fd6", text: "Sharpen classic sword fights, combos and strafing." },
      { id: "axe", name: "Axe", icon: "botAxe", accent: "#b0703a", text: "Work on axe hits, shield breaks and trading blows." },
      { id: "uhc", name: "UHC", icon: "botUhc", accent: "#d64545", text: "Practise UHC-style fights with healing, bows and careful positioning." },
      { id: "box", name: "Box Fight", icon: "botBox", accent: "#c8954f", text: "Fight inside a small box arena where every block and hit counts." },
      { id: "bridge", name: "Bridge", icon: "botBridge", accent: "#5b7fd6", text: "Practise bridging battles: knock the bot off and defend your side." },
      { id: "dojo", name: "Practice Dojo", icon: "botDojo", accent: "#c23b3b", text: "A relaxed space to drill fundamentals at your own pace." }
    ],
    tiersTitle: "Difficulty tiers",
    tiersIntro: "Step up when a tier starts to feel easy.",
    tiers: [
      { id: "easy", name: "Easy", color: "#1f9d55", reaction: "Slow, relaxed reactions", aim: "Loose aim that often misses", combo: "Rarely combos you" },
      { id: "medium", name: "Medium", color: "#b7791f", reaction: "Steady reactions", aim: "Fairly accurate aim", combo: "Sometimes strings hits together" },
      { id: "hard", name: "Hard", color: "#d9480f", reaction: "Quick reactions", aim: "Accurate aim", combo: "Combos you often and keeps pressure on" },
      { id: "god", name: "God", color: "#9333ea", aura: true, reaction: "Near-instant reactions", aim: "Very precise aim", combo: "Relentless combos that punish mistakes" }
    ],
    modesTitle: "Modes",
    modesIntro: "Choose how the bot behaves.",
    modes: [
      { id: "still", name: "Stand Still", text: "The bot stays in place so you can practise aim and combos freely." },
      { id: "follow", name: "Follow", text: "The bot follows you around without attacking." },
      { id: "shield", name: "Shield", text: "The bot blocks with a shield, so you practise breaking guards." },
      { id: "fight", name: "Fight", text: "The bot fights back using its difficulty tier." }
    ],
    settingsTitle: "Settings",
    settingsIntro: "Adjust a practice session to suit what you want to train.",
    settings: [
      { name: "Difficulty", text: "Switch between Easy, Medium, Hard and God." },
      { name: "Mode", text: "Pick Stand Still, Follow, Shield or Fight." },
      { name: "Knockback", text: "Tune how far hits push you and the bot." },
      { name: "Arena", text: "Choose the arena that fits the bot type you are practising." },
      { name: "Reset", text: "Reset the session and start fresh." }
    ],
    featureTitle: "Smart pathing",
    featureText: "Smart pathing: bots navigate around obstacles and never get stuck.",
    pickerTitle: "Try a setup",
    pickerIntro: "Pick a bot, a tier and a mode to preview your practice session."
  },
};
