// Site content for PULSE by El Mehdi: name, links, contact details, badge and credit.
// Applied by scripts/build.mjs to every page and JS module, so the pre-rendered HTML and the client code
// always agree (no hydration mismatch). Each rule must change something, or the build stops.
import { ME, BADGE, BADGE_CSS, CREDIT, creditCss, HIDE_FRAMER, rule, swap } from "./brand.mjs";

export const SOURCE = { site: "https://persistent-spots-198277.framer.app", hosts: ["framerusercontent.com", "fonts.gstatic.com", "fonts.googleapis.com", "pulssee.web.app", "app.framerstatic.com"] };
export const LIVE_URL = "https://pulse.elmehdii.workers.dev";
export const BRAND = "PULSE by El Mehdi";

const DESC = "PULSE wireless headphones: adaptive noise cancellation, 36-hour battery and studio-grade drivers. Product landing page by El Mehdi Sekrare.";
const isExternal = (href) => /^https?:/.test(href);

// footer link columns: "Label | link" lines (Framer component props)
const SUPPORT_FROM = "Shipping | #\nReturns | #\nWarranty | #\nContact | #";
const SUPPORT_TO = `Shipping | #\nReturns | #\nWarranty | #\nContact | mailto:${ME.email}`;
const FOLLOW_FROM = "Instagram | #\nX | #\nYouTube | #\nTikTok | #";
const FOLLOW = [["LinkedIn", ME.linkedin], ["GitHub", ME.github], ["Portfolio", ME.portfolio], ["Email", `mailto:${ME.email}`]];
const FOLLOW_TO = FOLLOW.map(([l, h]) => `${l} | ${h}`).join("\n");
const OLD_FOLLOW = ["Instagram", "X", "YouTube", "TikTok"];

export const RULES = [
  // <title>, description, share tags
  rule("title", (t, k) => k === "html" ? t.replace(/<title>Pulse<\/title>/, `<title>${BRAND} | Wireless headphones</title>`).replace(/(<meta (?:property|name)="(?:og|twitter):title" content=")Pulse"/g, `$1${BRAND}"`) : t),
  rule("page metadata (js)", (t, k) => k === "js" ? t.replace("return{description:`Made with Framer`,robots:`max-image-preview:large`,title:`Pulse`}", "return{description:`" + DESC + "`,robots:`max-image-preview:large`,title:`" + BRAND + " | Wireless headphones`}") : t),
  rule("description", (t, k) => k === "html" ? t.replace(/(<meta (?:name|property)="(?:description|og:description|twitter:description)" content=")Made with Framer"/g, `$1${DESC}"`) : t),
  // header logo: "PULSE" + a small "by El Mehdi"
  rule("logo js", (t, k) => k === "js" ? t.replace("letterSpacing:`-0.02em`},children:t}),!C&&", "letterSpacing:`-0.02em`},children:[t,m(`span`,{className:`ebm-by`,children:` by El Mehdi`})]}),!C&&") : t),
  rule("logo html", (t, k) => k === "html" ? t.replace(/(letter-spacing:-0\.02em">)PULSE(<\/button>)/, `$1PULSE<span class="ebm-by"> by El Mehdi</span>$2`) : t),
  // footer columns: Contact → email; Follow → his profiles (external ones open in a new tab)
  swap(SUPPORT_FROM, SUPPORT_TO, "support links (props)"),
  swap(FOLLOW_FROM, FOLLOW_TO, "follow links (props)"),
  rule("footer links open in a new tab (js)", (t, k) => k === "js" ? t.replace("children:e.links.map((e,t)=>m(`li`,{children:m(`a`,{href:e.href,style:", "children:e.links.map((e,t)=>m(`li`,{children:m(`a`,{href:e.href,.../^https?:/.test(e.href)?{target:`_blank`,rel:`noopener`}:{},style:") : t),
  rule("footer links (html)", (t, k) => {
    if (k !== "html") return t;
    t = t.replace(/<a href="#"( style="[^"]*">)Contact<\/a>/, `<a href="mailto:${ME.email}"$1Contact</a>`);
    OLD_FOLLOW.forEach((old, i) => {
      const [label, href] = FOLLOW[i];
      t = t.replace(new RegExp(`<a href="#"( style="[^"]*">)${old}</a>`), `<a href="${href.replace(/&/g, "&amp;")}"${isExternal(href) ? ' target="_blank" rel="noopener"' : ""}$1${label}</a>`);
    });
    return t;
  }),
  swap("© 2026 PULSE. All rights reserved.", `© 2026 ${BRAND} · ${ME.fullName}`, "copyright"),
  // badge + credit + hide Framer's badge
  rule("badge + credit", (t, k) => k === "html" ? t.replace("</head>", `${HIDE_FRAMER}${BADGE_CSS}${creditCss({ bg: "#0a0a0a", fg: "rgba(255,255,255,.5)", link: "#fff", line: "rgba(255,255,255,.08)", font: `"Inter",system-ui,sans-serif` })}<style data-ebm-by>.ebm-by{font-family:"Inter",system-ui,sans-serif;font-weight:500;font-size:.62em;letter-spacing:0;opacity:.72;white-space:nowrap}</style></head>`).replace(/<\/body>(?![\s\S]*<\/body>)/, `${CREDIT}${BADGE}</body>`) : t),
];

export function personalize(text, kind) {
  for (const r of RULES) text = r.run(text, kind);
  return text;
}

// Must not be left anywhere in the built pages/modules
export const LEFTOVERS = ["title:`Pulse`", "Made with Framer`", "Made with Framer\"", "persistent-spots-198277", "© 2026 PULSE. All rights reserved.", "TikTok | #", "Instagram | #", ">TikTok<", ">Instagram<"];
