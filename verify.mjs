#!/usr/bin/env node
/**
 * Self-check for the Seed Tools static storefront.
 * Usage (from this folder): node verify.mjs
 * Exits 0 when every check passes, 1 otherwise. No dependencies, no network.
 */
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = dirname(fileURLToPath(import.meta.url));
const read = (name) => readFileSync(join(root, name), 'utf8');

let passCount = 0;
let failCount = 0;
const pass = (msg) => { passCount += 1; console.log(`PASS  ${msg}`); };
const fail = (msg) => { failCount += 1; console.log(`FAIL  ${msg}`); };
const check = (cond, ok, bad) => (cond ? pass(ok) : fail(bad));

const VOID_TAGS = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr']);
const ENV_GUARD_RELEASE_URL = 'https://github.com/drrtw2000-coder/env-guard/releases/tag/v0.1.0';
const ENV_GUARD_PRO_URL = 'https://buy.polar.sh/polar_cl_9UhTf0DmS7HNOchOfhWAJkcVQmuVO1mhIspDe26aHaQ';
const ENV_GUARD_REPO_URL = 'https://github.com/drrtw2000-coder/env-guard';
const ENV_GUARD_ISSUES_URL = 'https://github.com/drrtw2000-coder/env-guard/issues';
const STOREFRONT_URL = 'https://drrtw2000-coder.github.io/nonpagebench-store/';
const WORKFLOW_VAULT_PREVIEW_URL = 'https://drrtw2000-coder.github.io/workflow-vault-preview/';
const TRADE_QUOTE_PREVIEW_URL = 'https://drrtw2000-coder.github.io/local-trade-quote-preview/';
const WORKFLOW_VAULT_CHECKOUT_URL = 'https://buy.polar.sh/polar_cl_afw6ItouIQ6AsVPd6JznJ77lMExwsmYxOFGum1QXEJ6';
const TRADE_QUOTE_CHECKOUT_URL = 'https://buy.polar.sh/polar_cl_bvDBFItAsoPKsMYykOxscR4GJMS7lFFsCKxIu1TymbK';
const STOREFRONT_ISSUES_URL = 'https://github.com/drrtw2000-coder/nonpagebench-store/issues';
const ENV_GUARD_PCC_URL = 'https://github.com/drrtw2000-coder/env-guard-pcc';
const N8N_PROVE_RECEIPT_URL = 'https://drrtw2000-coder.github.io/workflow-vault-preview/n8n-prove-receipts.json';
const TQW_CONFIGURATOR_URL = 'https://drrtw2000-coder.github.io/local-trade-quote-preview/#configure';
const VERIFIED_BUILD_CLEARINGHOUSE_URL = 'https://drrtw2000-coder.github.io/verified-build-clearinghouse/';
const APPROVED_EXTERNAL_URLS = new Set([
  ENV_GUARD_RELEASE_URL,
  ENV_GUARD_PRO_URL,
  ENV_GUARD_REPO_URL,
  ENV_GUARD_ISSUES_URL,
  WORKFLOW_VAULT_PREVIEW_URL,
  TRADE_QUOTE_PREVIEW_URL,
  WORKFLOW_VAULT_CHECKOUT_URL,
  TRADE_QUOTE_CHECKOUT_URL,
  STOREFRONT_ISSUES_URL,
  ENV_GUARD_PCC_URL,
  N8N_PROVE_RECEIPT_URL,
  TQW_CONFIGURATOR_URL,
  VERIFIED_BUILD_CLEARINGHOUSE_URL
]);
const EXPECTED_SLOTS = [
  { slot: 'workflow-vault', label: 'Buy — $25 USD', url: WORKFLOW_VAULT_CHECKOUT_URL, liveNote: 'Opens Polar secure checkout' },
  { slot: 'trade-quote-widget', label: 'Buy — $39 USD', url: TRADE_QUOTE_CHECKOUT_URL, liveNote: 'Opens Polar secure checkout' },
  { slot: 'env-guard-core', label: 'Get — free core', url: ENV_GUARD_RELEASE_URL, liveNote: 'Opens GitHub release (VSIX)' },
  { slot: 'env-guard-pro', label: 'Buy Pro — $29 USD', url: ENV_GUARD_PRO_URL, liveNote: 'Opens Polar secure checkout' },
  { slot: 'agent-rules-pack', label: 'Buy — $20 USD', url: '' },
  { slot: 'workers-saas-starter', label: 'Buy — $49 USD', url: '' },
  { slot: 'plainbench-sections', label: 'Buy — $59 USD', url: '' }
];
const PRODUCT_CHECKS = [
  {
    id: 'workflow-vault', slotIds: ['workflow-vault'], name: 'Workflow Vault', price: '$25',
    previewUrl: WORKFLOW_VAULT_PREVIEW_URL,
    must: ['12 n8n workflow', '4 make recipes', 'structurally validated', 'not executed end-to-end against third-party services', 'n8n 3.7.4', '12/12', 'not importable blueprints', 'commercial license v1.0', '79,761 bytes', 'polar checkout', 'file download benefit', 'instant', '24/24'],
    mustNot: ['license status pending', 'placeholder and grants no license', 'not listed on polar', 'checkout link pending', 'emailed manually', 'no automated download link', 'sent manually']
  },
  {
    id: 'trade-quote-widget', slotIds: ['trade-quote-widget'], name: 'Trade Quote Widget', price: '$39',
    previewUrl: TRADE_QUOTE_PREVIEW_URL,
    must: ['65/65', '30/30', 'not a binding quote', 'single-business commercial license v1.0', 'self-hosted source files', 'no tracking', '13 files', '50,623 bytes', 'polar checkout', 'file download benefit', 'instant', '24/24'],
    mustNot: ['license status pending', 'unlicensed', 'no license file is in the zip', 'owner decisions open', 'checkout link pending', 'emailed manually', 'no automated download link', 'sent manually']
  },
  {
    id: 'env-guard', slotIds: ['env-guard-core', 'env-guard-pro'], name: 'Env Guard', price: '$29',
    must: ['free core', '66/66', 'not a complete secret scanner', 'mit', '24,712 bytes', 'public key is embedded', 'signed sample key', 'marketplace listing still pending', 'polar checkout', 'manually after purchase'],
    mustNot: ['not sellable yet', 'no polar product exists yet', 'marketplace listing pending']
  },
  {
    id: 'agent-rules-pack', slotIds: ['agent-rules-pack'], name: 'Agent Rules Pack', price: '$20',
    must: ['15/15', '17/17', 'advisory context, not enforcement', 'agent rules pack commercial license v1.0', '19 entries', '34,499 bytes'],
    mustNot: ['license status pending', 'no license chosen yet', 'buyer zip not built yet', 'no license file']
  },
  {
    id: 'workers-saas-starter', slotIds: ['workers-saas-starter'], name: 'Workers SaaS Starter', price: '$49',
    must: ['12/12', 'in-memory per isolate', 'not a complete production saas', 'workers saas starter commercial license v1.0', '13 files', '24,311 bytes', 'owner sets the final price'],
    mustNot: ['license status pending', 'owner: choose license', 'grants no license', 'buyer zip not built yet']
  },
  {
    id: 'plainbench-sections', slotIds: ['plainbench-sections'], name: 'Plainbench Sections', price: '$59',
    must: ['8/8', 'does not support os 1.0', 'no app backend', 'no automatic discounts', 'static approximation', 'single-store commercial license v1.0', '17 entries', '42,483 bytes', 'owner sets the final price'],
    mustNot: ['license status pending', 'owner: choose license', 'no license chosen yet', 'buyer zip not built yet']
  }
];
const HYPE_TERMS = [
  'guaranteed', 'guarantee', '10x', 'testimonial', 'testimonials', 'trusted by', 'best-seller',
  'best seller', 'bestseller', 'risk-free', 'money-back', 'limited time', 'act now', 'hurry',
  'only today', 'passive income', 'get rich', 'proven results', '100% safe', 'must-have',
  'no-brainer', 'selling fast', 'almost gone', 'join thousands', 'loved by', '5-star', 'five-star'
];
const FORBIDDEN_BRAND = new RegExp('\\b' + ['page', 'bench'].join('') + '\\b', 'i');
const INVISIBLE = /[\u200b-\u200f\u202a-\u202e\u2060\ufeff]/;

function parseAttrs(attrText) {
  const attrs = {};
  const cleaned = attrText.replace(/\/\s*$/, ' ');
  const re = /([^\s"'=<>`/]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
  let m;
  while ((m = re.exec(cleaned)) !== null) {
    const key = m[1].toLowerCase();
    const val = m[2] !== undefined ? m[2] : (m[3] !== undefined ? m[3] : (m[4] !== undefined ? m[4] : ''));
    attrs[key] = val;
  }
  return attrs;
}

function decodeEntities(text) {
  return text
    .replace(/&mdash;/g, '—')
    .replace(/&ndash;/g, '–')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ');
}

function stripTags(html) {
  return decodeEntities(html.replace(/<[^>]*>/g, ' ')).replace(/\s+/g, ' ').trim();
}

function parseTags(html) {
  const tags = [];
  const errors = [];
  const noComments = html.replace(/<!--[\s\S]*?-->/g, '');
  const source = noComments
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '<script data-placeholder="1"></script>')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '<style data-placeholder="1"></style>');
  const stack = [];
  const re = /<(\/?)([a-zA-Z][\w:-]*)([^>]*)>/g;
  let m;
  while ((m = re.exec(source)) !== null) {
    const closing = m[1] === '/';
    const name = m[2].toLowerCase();
    const attrs = parseAttrs(m[3]);
    const selfClosing = /\/\s*$/.test(m[3]);
    if (closing) {
      if (stack.length === 0) {
        errors.push(`unexpected closing </${name}>`);
      } else {
        const open = stack.pop();
        if (open !== name) errors.push(`mismatched </${name}> (expected </${open}>)`);
      }
    } else {
      tags.push({ name, attrs, closing: false });
      if (!VOID_TAGS.has(name) && !selfClosing) stack.push(name);
    }
  }
  while (stack.length) errors.push(`unclosed <${stack.pop()}>`);
  return { tags, errors };
}

console.log('Seed Tools storefront — self-check\n');

// --- Files exist -----------------------------------------------------------
const requiredFiles = ['index.html', 'site.css', 'README.md', 'verify.mjs'];
for (const f of requiredFiles) {
  check(existsSync(join(root, f)), `file exists: ${f}`, `missing required file: ${f}`);
}
let html = '';
let css = '';
let readme = '';
try {
  html = read('index.html');
  css = read('site.css');
  readme = read('README.md');
} catch (err) {
  fail(`could not read core files: ${err.message}`);
  process.exit(1);
}

// --- Invisible / control characters ---------------------------------------
check(!INVISIBLE.test(html), 'index.html contains no invisible formatting characters', 'index.html contains invisible formatting characters');
check(!INVISIBLE.test(css), 'site.css contains no invisible formatting characters', 'site.css contains invisible formatting characters');
check(!INVISIBLE.test(readme), 'README.md contains no invisible formatting characters', 'README.md contains invisible formatting characters');

// --- Forbidden brand and hype words --------------------------------------
check(!FORBIDDEN_BRAND.test(html), 'index.html has no shelved brand reference', 'index.html contains the shelved brand');
check(!FORBIDDEN_BRAND.test(css), 'site.css has no shelved brand reference', 'site.css contains the shelved brand');
check(!FORBIDDEN_BRAND.test(readme), 'README.md has no shelved brand reference', 'README.md contains the shelved brand');

const lowHtml = html.toLowerCase();
const lowCss = css.toLowerCase();
const foundHype = HYPE_TERMS.filter((term) => lowHtml.includes(term) || lowCss.includes(term));
check(foundHype.length === 0, 'no banned sales-hype terms in index.html or site.css', `banned sales-hype terms found: ${foundHype.join(', ')}`);

// --- HTML structure -------------------------------------------------------
check(/^<!DOCTYPE html>/i.test(html.trim()), 'index.html starts with <!DOCTYPE html>', 'index.html is missing <!DOCTYPE html>');
check(/<html\b[^>]*\blang="en"/i.test(html), '<html lang="en"> present', 'missing lang="en" on <html>');
check(/<meta\b[^>]*name="viewport"[^>]*content="width=device-width, initial-scale=1"/i.test(html), 'responsive viewport meta present', 'missing responsive viewport meta');
check(/<meta\b[^>]*name="description"[^>]*content="[^"]{40,}"/i.test(html), 'meta description present', 'missing meta description');
check(/<title>[^<]{5,}<\/title>/i.test(html), 'non-empty <title> present', 'missing or empty <title>');
check(/<link\b[^>]*rel="stylesheet"[^>]*href="site\.css"[^>]*>/i.test(html), 'index.html links local site.css', 'index.html does not link site.css');

// --- Local-only social/meta polish ----------------------------------------
const faviconTag = /<link\b[^>]*rel="icon"[^>]*type="image\/svg\+xml"[^>]*href="(data:image\/svg\+xml,[^"]+)"/i.exec(html);
check(Boolean(faviconTag), 'inline SVG data URI favicon present (no extra icon file)', 'missing inline SVG data URI favicon link');
if (faviconTag) {
  const faviconData = faviconTag[1];
  check(!/https?:\/\//i.test(faviconData), 'favicon data URI contains no unapproved http(s) URL', 'favicon data URI contains an http(s) URL');
  let decodedIcon = '';
  try { decodedIcon = decodeURIComponent(faviconData.replace(/^data:image\/svg\+xml,/, '')); } catch { decodedIcon = ''; }
  check(/^<svg\b/i.test(decodedIcon) && /<\/svg>\s*$/i.test(decodedIcon) && !/<script\b/i.test(decodedIcon) && !/\bhref\s*=/i.test(decodedIcon),
    'favicon data URI decodes to a plain inline SVG with no script or links',
    'favicon data URI is not a plain inline SVG');
}
check(/<meta\b[^>]*property="og:title"[^>]*content="[^"]{5,}"/i.test(html), 'og:title meta present', 'missing og:title meta');
check(/<meta\b[^>]*property="og:description"[^>]*content="[^"]{40,}"/i.test(html), 'og:description meta present', 'missing og:description meta');
check(/<meta\b[^>]*property="og:type"[^>]*content="website"/i.test(html), 'og:type=website meta present', 'missing og:type=website meta');
check(html.includes(`<meta property="og:url" content="${STOREFRONT_URL}">`), 'og:url meta equals the canonical storefront URL', 'og:url meta missing or not the canonical storefront URL');
check(/<meta\b[^>]*name="twitter:card"[^>]*content="summary"/i.test(html), 'twitter:card=summary meta present', 'missing twitter:card=summary meta');
check(/<meta\b[^>]*name="twitter:title"[^>]*content="[^"]{5,}"/i.test(html), 'twitter:title meta present', 'missing twitter:title meta');
check(/<meta\b[^>]*name="twitter:description"[^>]*content="[^"]{40,}"/i.test(html), 'twitter:description meta present', 'missing twitter:description meta');
check(!/<meta\b[^>]*property="og:image"/i.test(html) && !/<meta\b[^>]*name="twitter:image"/i.test(html),
  'no og:image / twitter:image tags (no hosted social image exists yet)',
  'og:image or twitter:image is present without a hosted local image');

const { tags, errors } = parseTags(html);
if (errors.length === 0) pass('HTML tags are balanced and properly nested');
else errors.forEach((e) => fail(`HTML structure: ${e}`));

const ids = new Map();
for (const tag of tags) {
  if (tag.attrs.id !== undefined) {
    if (ids.has(tag.attrs.id)) fail(`duplicate id="${tag.attrs.id}"`);
    else ids.set(tag.attrs.id, tag);
  }
}
check(ids.size > 10, `unique ids collected (${ids.size})`, 'too few ids found');

// Anchor, asset and ARIA references
const localAssets = [];
const badAnchors = [];
const badAria = [];
const externalLinks = [];
for (const tag of tags) {
  if (tag.attrs.href !== undefined) {
    const href = tag.attrs.href;
    const rel = tag.attrs.rel || '';
    if (tag.attrs.href.startsWith('data:') && tag.name === 'link' && tag.attrs.rel === 'icon' && /^data:image\/svg\+xml,/i.test(href)) {
      // Inline favicon data URI; validated by the head metadata checks above.
    } else if (href.startsWith('#')) {
      if (href.length === 1 || !ids.has(href.slice(1))) badAnchors.push(href);
    } else if (/^[a-z][a-z0-9+.-]*:/i.test(href) || href.startsWith('//')) {
      if (
        APPROVED_EXTERNAL_URLS.has(href) &&
        tag.attrs.target === '_blank' &&
        /\bnoopener\b/.test(rel) &&
        /\bnoreferrer\b/.test(rel)
      ) {
        externalLinks.push(href);
      } else {
        badAnchors.push(href);
      }
    } else {
      localAssets.push(href);
    }
  }
  if (tag.attrs.src !== undefined) {
    const src = tag.attrs.src;
    if (/^[a-z][a-z0-9+.-]*:/i.test(src) || src.startsWith('//')) badAnchors.push(src);
    else localAssets.push(src);
  }
  for (const attr of ['aria-labelledby', 'aria-describedby']) {
    if (tag.attrs[attr]) {
      for (const ref of tag.attrs[attr].trim().split(/\s+/)) {
        if (!ids.has(ref)) badAria.push(`${attr}="${ref}"`);
      }
    }
  }
}
check(badAnchors.length === 0, 'all #anchors resolve and all external links are approved links opened safely', `unresolved or unapproved external links: ${[...new Set(badAnchors)].join(', ')}`);
check(badAria.length === 0, 'all aria-labelledby/aria-describedby references exist', `missing aria references: ${badAria.join(', ')}`);
const externalHrefSet = new Set(externalLinks);
check(
  externalHrefSet.has(ENV_GUARD_RELEASE_URL) && externalHrefSet.has(ENV_GUARD_PRO_URL) && externalHrefSet.has(ENV_GUARD_ISSUES_URL) &&
  externalHrefSet.has(WORKFLOW_VAULT_PREVIEW_URL) && externalHrefSet.has(TRADE_QUOTE_PREVIEW_URL) &&
  externalHrefSet.has(WORKFLOW_VAULT_CHECKOUT_URL) && externalHrefSet.has(TRADE_QUOTE_CHECKOUT_URL) && externalHrefSet.has(STOREFRONT_ISSUES_URL) &&
  externalHrefSet.has(ENV_GUARD_PCC_URL) && externalHrefSet.has(N8N_PROVE_RECEIPT_URL) && externalHrefSet.has(TQW_CONFIGURATOR_URL) && externalHrefSet.has(VERIFIED_BUILD_CLEARINGHOUSE_URL),
  `approved external links present (${externalLinks.length} total: release, Polar checkout, issues, 2 previews)`,
  `missing an approved live link; found: ${[...externalHrefSet].join(', ')}`
);
check(
  [...externalHrefSet].every((href) => href.startsWith('https://')),
  'every external link uses https://',
  'an external link is not https://'
);

for (const asset of [...new Set(localAssets)]) {
  const clean = asset.split(/[?#]/)[0];
  check(existsSync(join(root, clean)), `local asset exists: ${clean}`, `missing local asset: ${clean}`);
}
check(localAssets.every((a) => a === 'site.css'), 'the only external-file reference is site.css', `unexpected local asset references: ${localAssets.join(', ')}`);

// Headings and landmarks
const h1s = tags.filter((t) => t.name === 'h1');
const h2s = tags.filter((t) => t.name === 'h2');
check(h1s.length === 1, 'exactly one <h1>', `expected 1 <h1>, found ${h1s.length}`);
check(h2s.length >= 2, `multiple <h2> section headings (${h2s.length})`, 'too few <h2> headings');
check(tags.some((t) => t.name === 'main' && t.attrs.id === 'main') && /class="skip-link"[^>]*href="#main"/.test(html), 'skip link targets <main id="main">', 'missing skip link or main landmark');
check(tags.some((t) => t.name === 'header') && tags.some((t) => t.name === 'nav') && tags.some((t) => t.name === 'footer'), 'header, nav and footer landmarks present', 'missing landmark elements');
check(tags.some((t) => t.name === 'a' && t.attrs.href === '#top' && t.attrs['aria-label']), 'brand home link has aria-label', 'brand link missing aria-label');
check(!tags.some((t) => t.name === 'img'), 'no <img> elements that could load external images', 'unexpected <img> element');
check(tags.some((t) => t.name === 'svg' && t.attrs['aria-hidden'] === 'true'), 'decorative SVG is aria-hidden', 'logo SVG is not exposed safely');

// Inline script and no external scripts
const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
check(scripts.length === 1, 'exactly one inline <script>', `expected 1 script block, found ${scripts.length}`);
if (scripts.length === 1) {
  const attrs = parseAttrs(scripts[0][1]);
  check(attrs.src === undefined, 'inline script has no external src', 'script has a src attribute');
  check(/data-checkout-slot/.test(scripts[0][2]) && /data-checkout-url/.test(scripts[0][2]), 'inline script wires checkout slots', 'inline script does not reference checkout slots');
  check(!/<[a-zA-Z]/.test(scripts[0][2]), 'inline script contains no raw HTML tags in code', 'inline script contains suspicious raw HTML');
}

// --- External network / CSS checks ---------------------------------------
let maskedHtml = html.replace(/(data-checkout-url=")[^"]*(")/g, '$1$2');
for (const approved of APPROVED_EXTERNAL_URLS) {
  maskedHtml = maskedHtml.split(approved).join('');
}
// The canonical storefront URL is allowed only as og:url metadata, never as a loaded resource.
maskedHtml = maskedHtml.split(`<meta property="og:url" content="${STOREFRONT_URL}">`).join('<meta property="og:url" content="">');
check(!/https?:\/\//i.test(maskedHtml), 'no unapproved external http(s) URLs in index.html (only approved Env Guard and preview links)', 'index.html contains an unapproved external http(s) URL');
check(!/(?:href|src)\s*=\s*["']\/\//i.test(maskedHtml), 'no protocol-relative URLs in index.html', 'index.html contains a protocol-relative URL');
check(!/<script\b[^>]*\bsrc=/i.test(html), 'no external script tags', 'external script tag found');
check(!/<link\b[^>]*\bhref="https?:/i.test(html), 'no external stylesheet/font/preload links', 'external <link> found');
check(!/style="[^"]*url\(/i.test(html), 'no inline style url() references', 'inline style url() found');

check(!/https?:\/\//i.test(css), 'no external http(s) URLs in site.css', 'site.css contains an external http(s) URL');
check(!/@import/i.test(css), 'no @import in site.css', 'site.css uses @import');
check(!/url\(\s*['"]?(?:https?:)?\/\//i.test(css), 'no external CSS url() in site.css', 'site.css references an external URL');
const cssUrls = [...css.matchAll(/url\(\s*([^)]*?)\s*\)/gi)].map((m) => m[1]);
check(cssUrls.every((u) => /^['"]?data:/i.test(u)), 'all CSS url() values (if any) are data URIs', `unexpected CSS url() values: ${cssUrls.join(', ')}`);

const cssNoComments = css.replace(/\/\*[\s\S]*?\*\//g, '');
const cssNoStrings = cssNoComments.replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g, '""');
let depth = 0;
let balanced = true;
for (const ch of cssNoStrings) {
  if (ch === '{') depth += 1;
  else if (ch === '}') { depth -= 1; if (depth < 0) balanced = false; }
}
check(balanced && depth === 0, 'site.css braces are balanced', 'site.css has unbalanced braces');
check(/@media\s*\(max-width:\s*560px\)/.test(css) && /@media\s*\(max-width:\s*980px\)/.test(css), 'site.css includes responsive breakpoints', 'site.css is missing responsive breakpoints');
check(/prefers-reduced-motion/.test(css), 'site.css respects prefers-reduced-motion', 'site.css lacks prefers-reduced-motion handling');
check(/:focus-visible/.test(css), 'site.css provides focus-visible styling', 'site.css lacks focus-visible styling');

// --- Checkout slots ------------------------------------------------------
const slotTags = tags.filter((t) => t.name === 'a' && t.attrs['data-checkout-slot'] !== undefined);
const seenSlots = new Map();
for (const tag of slotTags) {
  const name = tag.attrs['data-checkout-slot'];
  if (seenSlots.has(name)) fail(`duplicate checkout slot: ${name}`);
  seenSlots.set(name, tag);
}
check(slotTags.length === EXPECTED_SLOTS.length, `checkout slots found: ${slotTags.length}`, `expected ${EXPECTED_SLOTS.length} checkout slots, found ${slotTags.length}`);
let pendingCount = 0;
let liveCount = 0;
for (const expected of EXPECTED_SLOTS) {
  const tag = seenSlots.get(expected.slot);
  if (!tag) { fail(`checkout slot missing: ${expected.slot}`); continue; }
  const attrs = tag.attrs;
  const hasUrlAttr = Object.prototype.hasOwnProperty.call(attrs, 'data-checkout-url');
  check(hasUrlAttr, `slot ${expected.slot} has a data-checkout-url attribute`, `slot ${expected.slot} lacks data-checkout-url`);
  if (!hasUrlAttr) continue;
  const url = attrs['data-checkout-url'].trim();
  const cta = attrs['data-cta'] || '';
  const price = attrs['data-price'] || '';
  check(cta.length > 0 && price.length > 0, `slot ${expected.slot} has CTA and price metadata`, `slot ${expected.slot} lacks data-cta or data-price`);
  if (url === '') {
    pendingCount += 1;
    check(attrs['aria-disabled'] === 'true' && attrs.href === '#buying' && /\bis-pending\b/.test(attrs.class || ''),
      `slot ${expected.slot} is an honest pending placeholder (disabled, dashed, points to #buying)`,
      `pending slot ${expected.slot} must keep aria-disabled="true", class is-pending and href="#buying"`);
    const anchorRe = new RegExp(`<a\\b[^>]*data-checkout-slot="${expected.slot}"[^>]*>([\\s\\S]*?)<\\/a>`);
    const inner = html.match(anchorRe);
    const labelText = inner ? stripTags(inner[1]) : '';
    check(labelText.includes(expected.label), `slot ${expected.slot} shows its expected label ("${expected.label}")`, `slot ${expected.slot} label mismatch (got "${labelText}")`);
  } else {
    liveCount += 1;
    check(/^https:\/\/[^\s"'<>]+$/i.test(url), `slot ${expected.slot} has a valid https checkout URL`, `slot ${expected.slot} has an invalid checkout URL: ${url}`);
    check(url === expected.url, `slot ${expected.slot} uses the expected live URL`, `slot ${expected.slot} URL mismatch: expected ${expected.url}, got ${url}`);
    check(attrs.href === url, `live slot ${expected.slot} has a matching static href`, `live slot ${expected.slot} href must equal data-checkout-url`);
    check(attrs.target === '_blank' && /\bnoopener\b/.test(attrs.rel || '') && /\bnoreferrer\b/.test(attrs.rel || ''),
      `live slot ${expected.slot} opens in a new tab with rel="noopener noreferrer"`,
      `live slot ${expected.slot} must set target="_blank" rel="noopener noreferrer"`);
    check(attrs['aria-disabled'] === undefined && /\bis-live\b/.test(attrs.class || '') && !/\bis-pending\b/.test(attrs.class || ''),
      `live slot ${expected.slot} is active in static markup (is-live, not disabled, not pending)`,
      `live slot ${expected.slot} must be is-live, with no is-pending class and no aria-disabled`);
    check((attrs['data-live-note'] || '') === expected.liveNote,
      `live slot ${expected.slot} has the expected live note ("${expected.liveNote}")`,
      `live slot ${expected.slot} live note mismatch: got "${attrs['data-live-note'] || ''}"`);
    const anchorRe = new RegExp(`<a\\b[^>]*data-checkout-slot="${expected.slot}"[^>]*>([\\s\\S]*?)<\\/a>`);
    const inner = html.match(anchorRe);
    const labelText = inner ? stripTags(inner[1]) : '';
    check(labelText.includes(expected.label), `live slot ${expected.slot} shows its expected label ("${expected.label}")`, `live slot ${expected.slot} label mismatch (got "${labelText}")`);
  }
}
for (const name of seenSlots.keys()) {
  if (!EXPECTED_SLOTS.some((s) => s.slot === name)) fail(`unexpected checkout slot: ${name}`);
}
console.log(`      checkout state: ${pendingCount} pending, ${liveCount} configured`);

// --- Product cards: names, prices, contents, honest limits ----------------
for (const product of PRODUCT_CHECKS) {
  const articleRe = new RegExp(`<article\\b[^>]*\\bid="${product.id}"[^>]*>([\\s\\S]*?)<\\/article>`);
  const match = html.match(articleRe);
  if (!match) { fail(`missing product article #${product.id}`); continue; }
  const raw = match[1];
  const text = stripTags(raw).toLowerCase();
  const rawLower = raw.toLowerCase();
  check(text.includes(product.name.toLowerCase()), `${product.name}: name present in its card`, `${product.name}: name missing from card #${product.id}`);
  check(text.includes(product.price.toLowerCase()), `${product.name}: price ${product.price} present in its card`, `${product.name}: price ${product.price} missing from card #${product.id}`);
  const missing = product.must.filter((needle) => !text.includes(needle.toLowerCase()));
  check(missing.length === 0, `${product.name}: required inclusions and honest limits present`, `${product.name}: missing required text: ${missing.join(' | ')}`);
  if (product.mustNot) {
    const stale = product.mustNot.filter((needle) => text.includes(needle.toLowerCase()));
    check(stale.length === 0, `${product.name}: no stale pending/not-sellable claims remain`, `${product.name}: stale text found: ${stale.join(' | ')}`);
  }
  for (const slotId of product.slotIds) {
    check(rawLower.includes(`data-checkout-slot="${slotId.toLowerCase()}"`), `${product.name}: checkout slot ${slotId} is inside its card`, `${product.name}: checkout slot ${slotId} is not inside its card`);
  }
  if (product.previewUrl) {
    const previewRe = new RegExp(`<a\\b[^>]*href="${product.previewUrl.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"[^>]*target="_blank"[^>]*rel="noopener noreferrer"[^>]*>`);
    check(previewRe.test(raw), `${product.name}: card links to its live preview safely`, `${product.name}: card is missing its approved preview link (target="_blank" rel="noopener noreferrer")`);
  }
  const labelled = /aria-labelledby="([^"]+)"/.exec(raw.slice(0, raw.indexOf('>'))) || /<article\b[^>]*aria-labelledby="([^"]+)"/.exec(match[0]);
  check(Boolean(labelled && ids.has(labelled[1])), `${product.name}: article aria-labelledby resolves`, `${product.name}: article aria-labelledby does not resolve`);
}

// --- README coverage ------------------------------------------------------
for (const needle of ['drrtw2000-coder', 'GitHub Pages', 'Cloudflare Pages', 'data-checkout-url', 'node verify.mjs', 'Start-Process', 'http.server', 'styles.css']) {
  check(readme.includes(needle), `README covers: ${needle}`, `README is missing: ${needle}`);
}
for (const expected of EXPECTED_SLOTS) {
  check(readme.includes(expected.slot), `README documents checkout slot: ${expected.slot}`, `README does not document slot: ${expected.slot}`);
}
for (const previewUrl of [WORKFLOW_VAULT_PREVIEW_URL, TRADE_QUOTE_PREVIEW_URL]) {
  check(readme.includes(previewUrl), `README documents live preview: ${previewUrl}`, `README does not document preview: ${previewUrl}`);
}

// --- Summary --------------------------------------------------------------
console.log(`\nSummary: ${passCount} passed, ${failCount} failed, ${passCount + failCount} total`);
if (failCount === 0) {
  console.log('RESULT: PASS');
} else {
  console.log('RESULT: FAIL');
  process.exitCode = 1;
}
