# Fave Network — website owner guide

This is the public website for **Fave Network**, a Minecraft server. It is a static site: plain HTML, CSS and JavaScript. There is no build step, no database and no framework. Almost all text, prices, links and lists live in one file, `js/ranks-config.js`.

## Run it locally

From the folder that contains `index.html`:

    python3 -m http.server 8080

Then open http://localhost:8080/ in a browser.

Opening `index.html` by double-clicking it (`file://`) mostly works, but the status widget, the cosmetics skin lookup and the sample status file need a local server, because browsers block those requests from `file://`. Use the command above.

## File map

    index.html               Home: wordmark, hero slider, status, marquee, explore, featured creators, practice teaser
    ranks.html               VIP, MVP and Champion (earned by playing)
    patron.html              Patron 1 / 2 / 3 with the currency switch (USD, EUR, GBP)
    community.html           Community page and the Featured creators showcase
    community-manager.html   Community Manager rank (staff-adjacent, earned, not a donation)
    leaderboards.html        Leaderboards (sample data until a live endpoint is set)
    practice.html            Practice Bots: bot types, tiers, modes, settings
    store.html               Store
    cosmetics.html           Cosmetic preview (skin viewer)
    status.html              Network Status: player count, services, Discord members online
    faq.html                 FAQ accordion
    legal.html               Legal hub
    privacy.html             Privacy Policy
    terms.html               Terms of Service
    refunds.html             Refund Policy (no refunds on digital items)

    css/styles.css           All styling. Theme colours are CSS variables at the top (:root).
    js/ranks-config.js       ALL editable content. Start here.
    js/main.js               Shared header, footer, navigation and page rendering.
    js/status.js             Live server status widget and Network Status page.
    js/cosmetics.js          Cosmetic preview logic.
    js/vendor/skinview3d.bundle.js   Vendored 3D skin viewer.
    js/vendor/LICENSE.skinview3d.txt License for skinview3d (MIT).

    assets/favicon.svg       Pixel favicon
    assets/fonts/            Self-hosted fonts (SIL Open Font License)
    assets/skins/steve.png   Default skin when a lookup fails
    assets/skins/alex.png    Alternate default skin
    assets/icons/            Patron clover PNGs at 16, 32 and 256 px (patron-1, patron-2, patron-3)
    assets/status-example.json  Example of the status endpoint response (sample data only)
    previews/                Screenshots, including previews/clovers-before-after.png
    .nojekyll                Lets GitHub Pages serve every file as-is
    README.md                This guide

The header and footer are not written into each page. `js/main.js` inserts them into the header and footer containers. The `data-page` attribute on `<body>` marks the current nav item.

Use relative links only (`ranks.html`, `css/styles.css`). Do not start links with `/`, or the site breaks when it is hosted in a subfolder such as https://xamesthomas.github.io/fave-network/ .

## Editing the config

Open `js/ranks-config.js`. It is one JavaScript object assigned to `window.FAVE_CONFIG`. Keep the commas, quotes and brackets. After editing, reload the page. If the page goes blank, open the browser console: a missing comma or quote is the usual cause.

Values marked PLACEHOLDER must be replaced before launch.

### Server address and Discord

In `server`:

- `ip`: the address players type to join. Currently the placeholder `play.example.invalid`.
- `discordUrl`: the Discord invite. Currently `https://discord.gg/YOUR-INVITE`.
- `discord.guildId`: optional numeric Discord server id. If set, and the server widget is enabled in Discord (Server Settings, Widget), the status page shows how many members are online. Leave it empty to hide that line.
- `wordmarkLines`: the two lines of the hero wordmark, currently Fave and Network.

### Ranks, prices and perks

- `ranks`: VIP, MVP and Champion. Each has a name, grind time, description and `perks` list.
- `patrons`: Patron 1, 2 and 3. Each has prices per currency and a `donateUrl`. The donate links are placeholders (`https://YOUR-STORE.example/patron-1` and the matching patron-2 and patron-3 links). Replace them with the real checkout links.
- `currencies`: USD, EUR and GBP. The visitor's choice is saved in the browser.
- Community Manager content is in the same file. It is an earned rank, not a donation.

### Featured creators

- `creatorsEnabled`: `true` shows the showcase on Home and `community.html`. Set `false` to hide it.
- `creators`: each entry has `name`, `handle`, `url`, `blurb`, and an original pixel-art `avatar`. Leave `url` empty to show the creator without a link. `image` can point to a local image if you want to replace the pixel avatar.

### Practice bots

The `practice` section holds the bot types, the tiers (Easy, Medium, Hard, God), the modes, the settings list and the teaser text. Each bot type uses an icon name that matches an entry in `icons`.

### Social links

`socials` lists Discord, YouTube and TikTok. They are placeholders:

- `https://discord.gg/YOUR-INVITE`
- `https://youtube.com/@YOUR-CHANNEL`
- `https://tiktok.com/@YOUR-HANDLE`

Set a `url` to an empty string to hide that link. `hidePlaceholderLinks` is `false` by default, so placeholder links stay visible. Set it to `true` to hide any social link whose URL still looks like a placeholder.

### Legal placeholders

In `legal`:

- `entity`: [PLACEHOLDER: owner / legal entity name]
- `contactEmail`: [PLACEHOLDER: contact email]
- `jurisdiction`: [PLACEHOLDER: jurisdiction]
- `effectiveDate`: [PLACEHOLDER: effective date]
- `paymentProcessor`: [PLACEHOLDER: payment processor, e.g. Tebex]

Template — have it reviewed. The privacy, terms and refund pages are a starting template, not legal advice. Fill in the placeholders and have the text reviewed before launch.

### Hero slider

`heroSlider.slides` is the list of slides under the logo. Each slide has an icon, kicker, title, text, button label, link and colours. `heroSlider.intervalMs` is the autoplay delay.

### Leaderboards

Sample rows are in `leaderboard`. To use live data, set `leaderboard.liveUrl` to a JSON URL that allows browser requests (CORS) and returns an object with arrays named for each tab, for example `kills` and `wins`, each item being `{ "name": "Player", "value": 1234 }`.

If that request fails, the sample data stays on screen and stays labelled as sample.

## Live server status

The compact status chip is in the header on every page and links to `status.html`. The Network Status page shows the player count, the maximum if known, an online/offline pulse, when the data was last updated, and a Services panel.

The widget refreshes every `server.status.refreshSeconds` seconds (default 30). It pauses while the tab is hidden and refreshes as soon as the tab is visible or the window is focused again. Number changes animate, except when the visitor has asked for reduced motion.

### Where the numbers come from

In priority order:

1. `server.status.endpoint`. A JSON URL that the server project exposes. Leave it empty until that URL exists. The endpoint must allow CORS (send Access-Control-Allow-Origin for this site, or *), otherwise the browser blocks the response and the site falls through to the next source.
2. Fallback: https://api.mcsrvstat.us/bedrock/3/ followed by the server IP, used only when `server.ip` is set and is not a placeholder. The configured pattern is `server.status.fallbackApiUrl`, where `{ip}` is replaced with `server.ip`.
3. Otherwise the site shows **Status unavailable**. It never shows made-up player counts.

Requests time out after `server.status.timeoutMs` (default 5000 ms). Timeouts, network errors and CORS failures are treated as no data.

### Endpoint contract

GET the endpoint. It returns JSON:

    {
      "online": true,
      "players": { "online": 42, "max": 200 },
      "services": [
        { "id": "mc", "name": "Minecraft Server", "online": true },
        { "id": "bot-main", "name": "Fave Bot", "online": true, "latencyMs": 80 }
      ],
      "updatedAt": "2026-01-01T12:00:00Z"
    }

- `online`: true if the Minecraft server is up.
- `players.online`: current player count. `players.max`: optional slot limit.
- `services`: optional list. Each item has `id`, `name`, `online` (true or false) and optional `latencyMs`.
- `updatedAt`: optional ISO 8601 time.

The same example is saved at `assets/status-example.json`. That file is sample data, not a live reading.

### Services panel

The list of services is `server.status.services`. The defaults are Minecraft Server, Fave Bot and Community Bot. Each row shows Online, Offline or Unknown.

- If the status endpoint returns `services`, those values are used. A service in the response that is not in the config is added to the list.
- Otherwise a service can have an optional `healthUrl`. A 2xx response means Online. A response that is not 2xx means Offline. If the request fails (timeout, network or CORS), the row stays Unknown.
- The Minecraft server row also follows the server online/offline result when the public ping is the source.
- If there is no data, the row shows Unknown.

A health URL must allow CORS. Example service entry:

    { id: "bot-main", name: "Fave Bot", healthUrl: "https://status.example.com/bot-main" }

### Test mode

Add `?statusMock=1` to any page URL, for example `status.html?statusMock=1`. The widget loads `assets/status-example.json` and labels the numbers as sample. Use this to preview the populated state. It does not contact the real server.

## Adding a page

1. Copy an existing page, for example `faq.html`, to a new file such as `about.html`.
2. Change the title, the meta description, the Open Graph tags and `data-page` on the body (use a new id, for example `about`).
3. Replace the main content. Keep the header and footer containers, and keep the script tags at the bottom: `js/ranks-config.js`, `js/main.js` and `js/status.js`.
4. Add the page to `nav` in `js/ranks-config.js`:

    { id: "about", label: "About", href: "about.html" }

5. If the header gets crowded, add the new id to `navMore` so it sits in the More menu on smaller desktop widths.
6. Link to it with a relative path.

## Deploy

Upload the contents of this folder (everything next to `index.html`) to any static host. There is nothing to compile.

### GitHub Pages

1. Put these files at the root of the repository (or in /docs).
2. Open Settings, then Pages.
3. Choose Deploy from a branch, branch main, folder / (root), and save.
4. The site is served at https://xamesthomas.github.io/fave-network/ once the repository is named fave-network.
5. Keep `.nojekyll` in the root.

### Netlify

1. Open https://app.netlify.com/drop and drag this folder onto the page, or connect the repository.
2. Leave the build command empty and set the publish directory to the folder that contains `index.html`.

### Vercel

1. Import the repository, or run `vercel` in this folder.
2. Framework preset: Other. Build command: empty. Output directory: the folder that contains `index.html`.

### Your own host

Copy the folder to the web root, for example /var/www/fave-network, and serve it as static files. Nginx example:

    server {
        listen 80;
        server_name store.example.com;
        root /var/www/fave-network;
        index index.html;

        location / {
            try_files $uri $uri/ =404;
        }
    }

Any static file server works the same way (Apache, Caddy, nginx).

## Placeholders still to fill in

- Server IP: `play.example.invalid`
- Discord invite: `https://discord.gg/YOUR-INVITE`
- YouTube: `https://youtube.com/@YOUR-CHANNEL`
- TikTok: `https://tiktok.com/@YOUR-HANDLE`
- Patron checkout links: `https://YOUR-STORE.example/patron-1`, patron-2 and patron-3
- Status endpoint: `server.status.endpoint` is empty until the server project provides one
- Discord guild id: empty until you want the members-online count
- Legal: entity, contact email, jurisdiction, effective date, payment processor
