<div align="center">

# PULSE by El Mehdi<sup>●</sup>

### A one-page landing for wireless headphones: scroll story, live stats, specs and colourways

A bold product page that tells its story as you scroll: pinned sections, letters that drop in one by one,
counters that run up to the real specs and a colour picker that cycles on its own. Fully responsive,
served as static files on Cloudflare.

[![Live demo](https://img.shields.io/badge/Live_demo-pulse.elmehdii.workers.dev-111111?style=for-the-badge&logo=cloudflare&logoColor=white)](https://pulse.elmehdii.workers.dev)

![Cloudflare](https://img.shields.io/badge/Deployed_on-Cloudflare_Workers-F38020?style=flat-square&logo=cloudflare&logoColor=white)
![Framer](https://img.shields.io/badge/Framer-site_%2B_code_components-0055FF?style=flat-square&logo=framer&logoColor=white)
![React](https://img.shields.io/badge/React-runtime-61DAFB?style=flat-square&logo=react&logoColor=black)
![Node](https://img.shields.io/badge/Node-22+-339933?style=flat-square&logo=node.js&logoColor=white)
![Responsive](https://img.shields.io/badge/Responsive-desktop_·_tablet_·_phone-111111?style=flat-square)

<br>

<a href="https://pulse.elmehdii.workers.dev"><img src="docs/hero.gif" alt="PULSE landing page: the Feel every beat hero with the headphones, then scrolling into Sound that moves with you" width="100%"></a>

</div>

<br>

## ✦ Highlights

- **Scroll story**: the page is one long scroll of pinned scenes (Feel every beat, Sound that moves with you, Engineered to obsess, Hear what you've been missing, Own the silence), with headlines whose letters drop in one by one.
- **Live stats**: counters run up to the specs as they come into view: 36 h playtime, 11 mm drivers, −45 dB noise cancellation, 249 g.
- **Specs**: drivers, codecs (LDAC · aptX Adaptive) and a 20 ms gaming-mode latency.
- **Colourways**: Volt, Sage, Cobalt, Violet and Rose cycle on their own; tap a colour to lock it.
- **Pre-order and newsletter**: a $199 pre-order block (ships worldwide, 30-day returns), a review and a "Stay in rhythm" sign-up.
- **My details everywhere**: the logo reads **PULSE by El Mehdi**, the page title and description are mine, and the footer links go to my LinkedIn, GitHub, portfolio and email, with a footer credit and the Built by El Mehdi badge.
- **One build, safe output**: `site/` stays as is; the build applies the changes to the page *and* the scripts (so React hydration still matches) and stops if an old detail is left anywhere.
- **Self-contained**: every script, font and image is served from the repo, nothing loads from Framer at runtime, and no analytics.

<br>

## ✦ Screenshots

<table>
  <tr>
    <td width="50%"><img src="docs/desktop-home.webp" alt="Hero: Feel every beat, with the PULSE headphones"><p align="center"><b>Hero</b>: feel every beat</p></td>
    <td width="50%"><img src="docs/desktop-sound.webp" alt="Sound that moves with you"><p align="center"><b>Sound</b>: adaptive drivers</p></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/desktop-features.webp" alt="Engineered to obsess: the four stats"><p align="center"><b>Engineered to obsess</b>: live stats</p></td>
    <td width="50%"><img src="docs/desktop-specs.webp" alt="Hear what you've been missing: drivers, codec, latency"><p align="center"><b>Specs</b>: drivers, codec, latency</p></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/desktop-colors.webp" alt="The five colourways"><p align="center"><b>Colourways</b>: tap to lock one</p></td>
    <td width="50%"><img src="docs/desktop-order.webp" alt="Own the silence: pre-order for $199"><p align="center"><b>Pre-order</b>: own the silence</p></td>
  </tr>
</table>

### On phone

<p align="center"><img src="docs/phone.webp" alt="Hero, colourways and pre-order on a phone" width="100%"></p>

<br>

## ✦ Page

| Section | What's there |
|---|---|
| Hero | Feel every beat: the headphones, 36 h battery · ANC · BT 5.4 |
| Sound | Sound that moves with you: adaptive drivers |
| Features | Engineered to obsess: four counters |
| Specs | Hear what you've been missing: drivers, codec, latency |
| Colors | Five colourways, auto-cycling, tap to lock, a review |
| Order | Own the silence: pre-order $199 |
| Footer | Stay in rhythm sign-up, shop, support and follow links, back to top |

<br>

## ✦ Stack

| | |
|---|---|
| **Site** | Framer (React page, code components for the scroll scenes, counters and colour picker) |
| **Build** | `scripts/build.mjs`: Node script, no dependencies, turns `site/` into static files in `dist/` |
| **Hosting** | Cloudflare Workers, static assets (`wrangler.toml`) |

Based on the **PULSE** Framer site, customised with my own details, branding and Cloudflare deploy.

<br>

## ✦ Getting started

```bash
git clone https://github.com/elmehdi-sekrare/PULSE.git
cd PULSE
npm start          # builds dist/ and serves it on http://localhost:5363
```

Node 22+. No packages to install.

| Command | What it does |
|---|---|
| `npm run build` | builds the static site into `dist/` |
| `npm start` | build + local preview on port 5363 |

### Change the content
Name, email and links live in [`scripts/brand.mjs`](scripts/brand.mjs) (`ME`); the title, description and footer changes in [`scripts/content.mjs`](scripts/content.mjs). Edit, then rebuild.

<br>

## ✦ Deploy

1. Cloudflare → **Workers & Pages → Create → Import a repository** → pick `PULSE`, project name **pulse**.
2. Build command: leave empty (or `node scripts/build.mjs`). Deploy command: `npx wrangler deploy`. [`wrangler.toml`](wrangler.toml) runs the build and uploads `dist/`.
3. **Deploy.** The site is live at `https://pulse.elmehdii.workers.dev`, and every push to `main` redeploys.

<br>

## ✦ Project structure

```
.
├── site/
│   ├── pages/          the pre-rendered page (+ 404)
│   ├── x/              scripts, styles, fonts and images used by the page
│   └── index.json      index of the files in site/x/
├── scripts/
│   ├── build.mjs       static build → dist/ (local URLs, headers, 404, robots)
│   ├── content.mjs     brand, title, footer links
│   ├── brand.mjs       my details, the Built by El Mehdi badge and footer credit
│   └── serve.mjs       local preview server
├── docs/               README images
└── wrangler.toml       Cloudflare build + deploy settings
```

<br>

## ✦ Contact

**El Mehdi Sekrare**: web developer, Mohammedia, Morocco

[![LinkedIn](https://img.shields.io/badge/LinkedIn-El_Mehdi_Sekrare-0A66C2?style=flat-square&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/el-mehdi-sekrare-77000629b)
[![Email](https://img.shields.io/badge/Email-elmehdisekrare%40gmail.com-EA4335?style=flat-square&logo=gmail&logoColor=white)](mailto:elmehdisekrare@gmail.com)
[![GitHub](https://img.shields.io/badge/GitHub-elmehdi--sekrare-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/elmehdi-sekrare)
[![Portfolio](https://img.shields.io/badge/Portfolio-elmehdii.workers.dev-111111?style=flat-square&logo=cloudflare&logoColor=white)](https://portfolio.elmehdii.workers.dev/)
