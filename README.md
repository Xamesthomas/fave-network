# Vantage Network — Store Website

A cinematic, single-page store and landing site for the Vantage Network Minecraft server.
Plain HTML5, CSS3 and vanilla JavaScript. No frameworks, no build step, no stock photos.

## What's inside

```
index.html            Page structure (sections are filled in from the config)
css/styles.css        All styling; theme colours are CSS custom properties in :root
js/ranks-config.js    ALL editable content: server info, links, ranks, perks, prices, icons, leaderboard, socials
js/main.js            Layout + behaviour. You shouldn't need to edit this.
assets/fonts/         Self-hosted fonts (Press Start 2P, Pixelify Sans, Space Grotesk — SIL Open Font License)
assets/favicon.svg    Pixel-art favicon
previews/             PNG screenshots of the key sections (desktop 1440, tablet 768, mobile 390)
.nojekyll             Lets GitHub Pages serve the files as-is
```

## Preview locally

Open `index.html` directly in a browser, or run a tiny local server:

```bash
cd vantage-store
python3 -m http.server 8080
# then visit http://localhost:8080
```

## Deploy

The site is fully static — upload the folder contents (everything next to `index.html`) to any static host.

### Netlify (drag and drop)
1. Go to https://app.netlify.com/drop
2. Drag the `vantage-store` folder onto the page.
3. Netlify gives you a URL straight away. Add a custom domain under *Domain settings* if you want one.

### Vercel
1. Install the CLI: `npm i -g vercel`
2. In the `vantage-store` folder run `vercel` (and `vercel --prod` to publish).
3. When asked for a framework preset choose **Other**; leave the build command empty and set the output directory to `.`.
   Or import the GitHub repo in the Vercel dashboard with the same settings.

### GitHub Pages
1. Push the contents of this folder to a GitHub repository (branch `main`).
2. In the repo go to **Settings → Pages**.
3. Under *Build and deployment* choose **Deploy from a branch**, branch `main`, folder `/ (root)`, then Save.
4. After a minute the site is live at `https://<user>.github.io/<repo>/`.
   The empty `.nojekyll` file is already included so GitHub serves every file unchanged.

### Your own domain / server (nginx)
Copy the folder to the server, e.g. `/var/www/vantage-store`, and add:

```nginx
server {
    listen 80;
    server_name store.example.com;   # your domain
    root /var/www/vantage-store;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location ~* \.(css|js|ttf|svg|png)$ {
        expires 7d;
        add_header Cache-Control "public";
    }
}
```

Then `sudo nginx -t && sudo systemctl reload nginx`. For HTTPS, run `sudo certbot --nginx -d store.example.com`.
Apache, Caddy or any shared host that serves static files works the same way — just upload the files.

## Editing the content (js/ranks-config.js)

Everything visitors read comes from `window.VANTAGE_CONFIG` in `js/ranks-config.js`.
Open it in any text editor, change the values, save, and re-upload. Keep the JavaScript syntax intact:
strings in quotes, items separated by commas.

### Placeholders to replace before launch

| Setting | Current placeholder |
|---|---|
| `server.ip` | `play.vantage.example` |
| `server.discordUrl` | `https://discord.gg/YOUR-INVITE` |
| `patrons[0].donateUrl` | `https://YOUR-STORE.example/patron-1` |
| `patrons[1].donateUrl` | `https://YOUR-STORE.example/patron-2` |
| `patrons[2].donateUrl` | `https://YOUR-STORE.example/patron-3` |
| `socials` YouTube / TikTok / X | `https://youtube.com/@YOUR-CHANNEL`, `https://tiktok.com/@YOUR-HANDLE`, `https://x.com/YOUR-HANDLE` |
| `server.status.enabled` | `false` — set to `true` once the real IP is in |
| `leaderboard.data` | Sample players (`SamplePlayer01` …), labelled "Sample data" on the page |

### Change prices
Each Patron has a price per currency:

```js
price: { USD: 50, EUR: 45, GBP: 40 },
```

The USD / EUR / GBP toggle switches every price on the page and remembers the visitor's choice in the browser (localStorage).
The default currency is `currencies.default`.

### Change perks, grind time or text
Edit the `perks` array, `grind`, `tagline` or section headings (`ranksSection`, `patronSection`, `communityManager`, `leaderboard`, `footer`).

### Make an earned rank purchasable
Ranks show "Earn it by playing" while `price: null`. Set a price to show it instead:

```js
price: { USD: 5, EUR: 4.5, GBP: 4 },
```

Note: Minecraft's usage guidelines restrict selling gameplay advantages, so keep paid perks cosmetic or hub-only.

### Add a rank
Copy an existing entry in the `ranks` array and change its values:

```js
{
  id: "legend",
  name: "Legend",
  icon: "legend",          // key of an icon in the icons section
  tierLabel: "Tier IV",
  grind: "4–6 months",
  tagline: "…",
  accent: "#f2c14e",       // card colour
  accent2: "#ffe9a3",      // secondary colour
  price: null,
  earnLabel: "Earn it by playing",
  perks: ["Perk one", "Perk two"]
}
```

The ranks grid is designed around three cards on desktop; with more ranks, cards wrap onto new rows.
To show a new icon in the hero, it must be referenced by a rank, patron or the Community Manager entry (the hero picks from those).

### Swap or draw icons
Icons are 8×8 pixel matrices under `icons`:

```js
vip: {
  palette: { o: "#0b2a5c", b: "#2f7fe6", l: "#6fb6ff", w: "#e6f4ff" },
  matrix: [
    "........",
    ".oooooo.",
    "olbbbbdo",
    ...
  ]
}
```

- Each string is one row of exactly 8 characters.
- `.` is transparent. Any other character uses the colour with that name in `palette`.
- They are drawn as inline SVG with crisp edges, so they stay sharp at any size and on retina screens.

To reuse your in-game icon art, copy its pixels into this grid.

## Live server status (player count)

In `server.status`:

```js
status: {
  enabled: false,
  apiUrl: "https://api.mcsrvstat.us/bedrock/3/{ip}",
  refreshSeconds: 120,
  ...
}
```

- Set your real `server.ip`, then set `enabled: true`.
- `{ip}` is replaced with `server.ip`.
- Use `https://api.mcsrvstat.us/3/{ip}` for a Java server, or `https://api.mcsrvstat.us/bedrock/3/{ip}` for Bedrock.
- If the request fails, times out or is disabled, the pill shows "Status unavailable · —" with an amber dot. If the API reports the server offline, it shows "Server offline" with a red dot.

## Live leaderboard

By default the leaderboard shows the sample data in `leaderboard.data` and displays a "Sample data — not live stats" badge.

To use live data, set `leaderboard.liveUrl` to a JSON endpoint that allows browser requests (CORS) and returns:

```json
{
  "kills": [ { "name": "Player", "value": 1234 } ],
  "wins":  [ { "name": "Player", "value": 321 } ]
}
```

When the live data loads, it replaces the sample data and the badge is hidden. If the request fails, the configured sample data stays on screen.
Each tab in `leaderboard.tabs` matches a key in that JSON, so you can rename or add categories (for example `streaks`) as long as the data uses the same key.

## Accessibility and performance
- Semantic landmarks, labelled controls, keyboard-operable tabs and menu, visible focus rings.
- `prefers-reduced-motion: reduce` turns off animations, floating icons and the starfield.
- Animations use transform and opacity only. The starfield canvas pauses when the hero is off-screen or the tab is hidden.
- Fonts are self-hosted, so the page makes no third-party requests unless you enable the status API or a live leaderboard.
