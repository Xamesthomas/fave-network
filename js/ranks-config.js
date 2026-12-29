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
   * BRAND — official Fave brand logo (supplied by owner, swappable via brand.logo).
   * -------------------------------------------------------------- */
  brand: {
    name: "Fave Network",
    logo: "assets/brand/fave-logo-512.png",
    logoOriginal: "assets/brand/fave-logo-original.jpg",
    logoAlt: "Fave Network logo",
    logoSource: "Supplied by owner"
  },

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
    store: { img: "assets/mc/emerald.png", alt: "Minecraft Emerald" },

    botCrystal: { img: "assets/mc/end_crystal.png", alt: "Minecraft End Crystal" },
    botMace: { img: "assets/mc/mace.png", alt: "Minecraft Mace" },
    botSword: { img: "assets/mc/diamond_sword.png", alt: "Minecraft Diamond Sword" },
    botAxe: { img: "assets/mc/diamond_axe.png", alt: "Minecraft Diamond Axe" },
    botUhc: { img: "assets/mc/golden_apple.png", alt: "Minecraft Golden Apple" },
    botBox: { img: "assets/mc/shield.png", alt: "Minecraft Shield" },
    botBridge: { img: "assets/mc/netherite_chestplate.png", alt: "Minecraft Netherite Chestplate" },
    botDojo: { img: "assets/mc/iron_sword.png", alt: "Minecraft Iron Sword" },
    mcNetheriteSword: { img: "assets/mc/netherite_sword.png", alt: "Minecraft Netherite Sword" },
    mcBow: { img: "assets/mc/bow.png", alt: "Minecraft Bow" },
    mcTotem: { img: "assets/mc/totem_of_undying.png", alt: "Minecraft Totem of Undying" },
    mcPearl: { img: "assets/mc/ender_pearl.png", alt: "Minecraft Ender Pearl" },
    mcWindCharge: { img: "assets/mc/wind_charge.png", alt: "Minecraft Wind Charge" },
    mcFirework: { img: "assets/mc/firework_rocket.png", alt: "Minecraft Firework Rocket" },
    mcNetherStar: { img: "assets/mc/nether_star.png", alt: "Minecraft Nether Star" },
    mcDiamond: { img: "assets/mc/diamond.png", alt: "Minecraft Diamond" },
    mcElytra: { img: "assets/mc/elytra.png", alt: "Minecraft Elytra" },
    mcCompass: { img: "assets/mc/compass_16.png", alt: "Minecraft Compass" },
    mcGoldenHelmet: { img: "assets/mc/golden_helmet.png", alt: "Minecraft Golden Helmet" },
    mcArmorStand: { img: "assets/mc/armor_stand.png", alt: "Minecraft Armor Stand" },
    mcNameTag: { img: "assets/mc/name_tag.png", alt: "Minecraft Name Tag" },
    mcBook: { img: "assets/mc/writable_book.png", alt: "Minecraft Book and Quill" },
    logo: { img: "assets/brand/fave-logo-512.png", alt: "Fave Network logo", isBrand: true }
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
    eyebrow: "Hall of honour",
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
      { id: "network", icon: "logo", kicker: "Welcome to", title: "Fave Network", text: "Climb the ranks. Earn your view from the top.", cta: "Explore the network", href: "index.html#explore", accent: "#0241c2", accent2: "#47dcfc" }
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
    ],
    gallery: [
      { id: "crown", name: "Crown", img: "assets/cosmetics/cos-crown.png", tag: "Headwear" },
      { id: "santa", name: "Santa hat", img: "assets/cosmetics/cos-santa.png", tag: "Seasonal" },
      { id: "party", name: "Party hat", img: "assets/cosmetics/cos-party.png", tag: "Headwear" },
      { id: "halo", name: "Halo", img: "assets/cosmetics/cos-halo.png", tag: "Aura" },
      { id: "wings", name: "Wings", img: "assets/cosmetics/cos-wings.png", tag: "Back" },
      { id: "cape", name: "Royal cape", img: "assets/cosmetics/cos-cape.png", tag: "Back" }
    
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
  marquee: [
    { label: "Crystal PvP", img: "assets/mc/end_crystal.png" },
    { label: "Mace Smash", img: "assets/mc/mace.png" },
    { label: "Sword Duel", img: "assets/mc/diamond_sword.png" },
    { label: "Axe & Shield", img: "assets/mc/diamond_axe.png" },
    { label: "UHC", img: "assets/mc/golden_apple.png" },
    { label: "Box Fight", img: "assets/mc/shield.png" },
    { label: "Bridge", img: "assets/mc/netherite_chestplate.png" },
    { label: "Practice Dojo", img: "assets/mc/iron_sword.png" },
    { label: "Patron Store", img: "assets/mc/emerald.png" },
    { label: "Cosmetics", img: "assets/mc/elytra.png" },
    { label: "Leaderboards", img: "assets/mc/nether_star.png" },
    { label: "Wind Charge", img: "assets/mc/wind_charge.png" }
  ],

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
      { id: "easy", name: "Easy", level: 1, icon: "botDojo", color: "#168a48", badge: "Warm-up", reaction: "Slow, relaxed reactions", aim: "Loose aim that often misses", combo: "Rarely combos you" },
      { id: "medium", name: "Medium", level: 2, icon: "botSword", color: "#b7791f", badge: "Steady", reaction: "Steady reactions", aim: "Fairly accurate aim", combo: "Sometimes strings hits together" },
      { id: "hard", name: "Hard", level: 3, icon: "mcNetheriteSword", color: "#d9480f", badge: "Competitive", reaction: "Quick reactions", aim: "Accurate aim", combo: "Combos you often and keeps pressure on" },
      { id: "god", name: "God", level: 4, icon: "mcNetherStar", color: "#8b2cf5", badge: "Apex Tier", aura: true, reaction: "Near-instant reactions", aim: "Very precise aim", combo: "Relentless combos that punish mistakes" }
    ],
    setupMenusTitle: "In-game bot setup menus",
    setupMenusIntro: "The exact Minecraft chest menus used on Fave Network to pick a mode, cycle difficulty tiers, set stance and launch a session.",
    setupMenus: [
      { id: "bot-type", title: "Practice Dojo — Bot Type Picker", caption: "6x9 chest menu matching the server: Crystal PvP (slot 10), Mace Smash (12), Sword Duel (14), Axe & Shield (16), Box Fight (28), Bridge (30), UHC / Aim Battle (32), Practice Dojo (34) and Back to Hub (49).", img: "assets/setup/01-bot-type-picker.png", alt: "Minecraft chest GUI showing the Practice Dojo bot type picker with vanilla item icons" },
      { id: "tier-picker", title: "Bot Setup — Difficulty Tier (Easy / Medium / Hard / God)", caption: "Slot 12 (Golden Helmet) cycles between EASY, MEDIUM, HARD and GOD difficulty tiers before launching the fight.", img: "assets/setup/02-tier-picker.png", alt: "Minecraft chest GUI showing the Bot Setup menu with the Difficulty Tier slot highlighted" },
      { id: "stance-picker", title: "Bot Setup — Stance / Mode", caption: "Slot 10 (Armor Stand) cycles bot behaviour between STAND_STILL, FOLLOW, SHIELD and FIGHT.", img: "assets/setup/03-stance-picker.png", alt: "Minecraft chest GUI showing the Bot Setup menu with the Stance slot highlighted" },
      { id: "behaviour-settings", title: "Bot Setup — Behaviour, Presets & Launch", caption: "Configure Bot Count (slot 14), Strafe ON/OFF (16), W-Tap ON/OFF (28), Save Preset (30) and click START FIGHT (33). Smart pathing prevents bots getting stuck.", img: "assets/setup/04-behaviour-settings.png", alt: "Minecraft chest GUI showing Bot Setup behaviour toggles and the emerald Start Fight button" }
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
