# Fave Network — Official Public Website

Static, multi-page website for **Fave Network**, a Minecraft PvP & Practice community network. Built with pure HTML, CSS, and vanilla JavaScript — zero frameworks, zero build step, deployable to GitHub Pages, Cloudflare Pages, Netlify, or any static host.

## Brand & Assets

### Official Logo
- **Source**: Supplied by owner (`assets/brand/fave-logo-original.jpg`, 1254×1254 JPG).
- **Derivatives** (resized only, no redrawing or recolouring):
  - `assets/brand/fave-logo-32.png` — favicon
  - `assets/brand/fave-logo-180.png` — Apple touch icon
  - `assets/brand/fave-logo-512.png` — navigation bar tile (42px), hero anchor tile (300px desktop / 200px mobile), footer mark
  - `assets/brand/fave-og.png` — 1200×630 Open Graph / social preview card centred on a matching logo-blue gradient
- **Accent Palette**: Tuned directly to the official logo's blues (`#022ba1`, `#0036b4`, `#0241c2`, `#0696f9`, `#47dcfc`, `#04073c`) on a crisp light theme.

### Native Minecraft Item Textures
All item icons (Practice Bots, Store Emerald, Elytra, Diamond, Nether Star, Compass, Totem, Chest GUI items, etc.) use vanilla **Minecraft 1.21.4** item textures stored in `assets/mc/` and rendered with `image-rendering: pixelated`:
- `end_crystal.png`, `mace.png`, `diamond_sword.png`, `netherite_sword.png`, `iron_sword.png`, `diamond_axe.png`, `netherite_axe.png`, `golden_apple.png`, `bow.png`, `netherite_chestplate.png`, `golden_helmet.png`, `armor_stand.png`, `lime_dye.png`, `gray_dye.png`, `comparator.png`, `emerald.png`, `arrow.png`, `totem_of_undying.png`, `ender_pearl.png`, `wind_charge.png`, `firework_rocket.png`, `name_tag.png`, `nether_star.png`, `diamond.png`, `elytra.png`, `writable_book.png`, `compass_16.png`, `shield.png`, `head_steve.png`, `head_alex.png`.
- **Attribution**: Minecraft textures © Mojang; used per Minecraft usage guidelines; Fave Network is not affiliated with Mojang or Microsoft.

### In-Game Bot Setup Menu Renders
Faithful 6×9 Minecraft Chest GUI renders in `assets/setup/`, matching the live server's `Practice Dojo` and `Bot Setup` menus (exact slot indices, vanilla items, and tooltip lore):
- `assets/setup/01-bot-type-picker.png`
- `assets/setup/02-tier-picker.png`
- `assets/setup/03-stance-picker.png`
- `assets/setup/04-behaviour-settings.png`

### 3D Cosmetic Viewer Renders
Real 3D renders captured from the site's `skinview3d` cosmetic viewer in `assets/cosmetics/`:
- `cos-crown.png`, `cos-santa.png`, `cos-party.png`, `cos-halo.png`, `cos-wings.png`, `cos-cape.png`.

## Pages (15)
- `index.html` — Home (Official Logo Hero, Network Stats Strip, Vanilla Item Marquee, 6-Card Bento Grid, Practice Bots + Chest GUI Teaser, 3D Cosmetics Showcase, Creators)
- `practice.html` — Practice Bots (Easy / Medium / Hard / God Difficulty Tiers, 8 Bot Types with Tier Strips, Interactive 6×9 In-Game Chest GUI + Exported Setup Menu Gallery & Lightbox, Modes, Interactive Picker, Settings & Smart Pathing)
- `ranks.html` — Earned Ranks (VIP, MVP, Champion)
- `patron.html` — Patron Supporter Tiers (Green & Gold Clovers, multi-currency checkout)
- `store.html` — Store overview
- `cosmetics.html` — Interactive 3D Java & Bedrock Skin + Cosmetic Viewer + Rendered Gallery
- `leaderboards.html` — Network Leaderboards (Kills & Wins)
- `status.html` — Live Network Status (supports `?statusMock=1` preview mode)
- `community.html` — Featured Minecraft Creators
- `community-manager.html` — Community Manager profile
- `faq.html` — Frequently Asked Questions
- `legal.html`, `privacy.html`, `terms.html`, `refunds.html` — Legal & Policy pages

## Local Preview
```bash
python3 -m http.server 8080
# Open http://localhost:8080/index.html
```
