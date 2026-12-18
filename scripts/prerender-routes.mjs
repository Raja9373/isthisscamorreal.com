import fs from 'fs';
import path from 'path';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const distDir = path.resolve(process.cwd(), 'dist');
const indexHtmlPath = path.join(distDir, 'index.html');
const scamsDataPath = path.resolve(process.cwd(), 'public', 'scams-data.js');
const intelDataPath = path.resolve(process.cwd(), 'public', 'scam-intel-data.js');

if (!fs.existsSync(indexHtmlPath)) {
  console.error('dist/index.html not found. Run vite build first.');
  process.exit(1);
}
if (!fs.existsSync(scamsDataPath)) {
  console.error('public/scams-data.js not found.');
  process.exit(1);
}
if (!fs.existsSync(intelDataPath)) {
  console.error('public/scam-intel-data.js not found.');
  process.exit(1);
}

require(intelDataPath);
const INTEL_DATA = globalThis.SCAM_INTEL_DATA;
if (!INTEL_DATA || !Array.isArray(INTEL_DATA.TOOLS_HUB_PAGES) || !Array.isArray(INTEL_DATA.DOMAIN_CHECK_GUIDES)) {
  console.error('Failed to load SCAM_INTEL_DATA from public/scam-intel-data.js');
  process.exit(1);
}

const baseHtml = fs.readFileSync(indexHtmlPath, 'utf-8');
const scamsJsContent = fs.readFileSync(scamsDataPath, 'utf-8');

const dbMatch = scamsJsContent.match(/window\.GLOBAL_SCAMS_DATABASE\s*=\s*(\[\s*\{[\s\S]*?\}\s*\]);/);
const catMatch = scamsJsContent.match(/window\.SCAMPEDIA_CATEGORIES\s*=\s*(\[\s*\{[\s\S]*?\}\s*\]);/);

if (!dbMatch || !catMatch) {
  console.error('Failed to parse GLOBAL_SCAMS_DATABASE or SCAMPEDIA_CATEGORIES from public/scams-data.js');
  process.exit(1);
}

const SCAMS_DB = JSON.parse(dbMatch[1]);
const CATEGORIES = JSON.parse(catMatch[1]);

const BASE_URL = 'https://www.isthisscamorreal.com';
const OG_IMAGE = `${BASE_URL}/og-image.jpg?v=2`;
const LAST_MOD = '2026-12-18';

function escapeAttr(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function safeJsonLd(obj) {
  return JSON.stringify(obj).replace(/<\//g, '<\\/');
}

const COUNTRIES = [
  {
    slug: 'usa',
    name: 'USA',
    flag: '🇺🇸',
    agency: 'FTC ReportFraud & FBI IC3',
    helpline: 'ReportFraud.ftc.gov & ic3.gov (Dial 1-877-FTC-HELP)',
    url: 'https://reportfraud.ftc.gov',
    intro: 'Verified SMS smishing, USPS parcel scams, toll road texts, IRS impersonators, Medicare fraud, and AI voice-cloning scams targeting United States residents.'
  },
  {
    slug: 'uk',
    name: 'UK',
    flag: '🇬🇧',
    agency: 'Action Fraud UK & NCSC',
    helpline: 'Dial 0300 123 2040 or visit actionfraud.police.uk (Forward scam SMS to 7726)',
    url: 'https://www.actionfraud.police.uk',
    intro: 'Verified HMRC tax refund phishing, Royal Mail delivery texts, bank safe-account calls, and fixed-rate bond scams targeting United Kingdom citizens.'
  },
  {
    slug: 'india',
    name: 'India',
    flag: '🇮🇳',
    agency: 'I4C National Cybercrime Portal',
    helpline: 'Dial 1930 immediately (Golden Hour freeze) or file at cybercrime.gov.in',
    url: 'https://cybercrime.gov.in',
    intro: 'Verified Digital Arrest police/CBI video scams, UPI collect-request traps, India Post customs smishing, SBI/HDFC KYC APKs, and Telegram YouTube task scams targeting India.'
  },
  {
    slug: 'canada',
    name: 'Canada',
    flag: '🇨🇦',
    agency: 'Canadian Anti-Fraud Centre (CAFC)',
    helpline: 'Call 1-888-495-8501 or report at antifraudcentre-centreantifraude.ca',
    url: 'https://antifraudcentre-centreantifraude.ca',
    intro: 'Verified CRA tax threats, Interac e-Transfer phishing, Canada Post smishing, and grandparent emergency call scams targeting Canadian residents.'
  },
  {
    slug: 'australia',
    name: 'Australia',
    flag: '🇦🇺',
    agency: 'ACCC Scamwatch & National Anti-Scam Centre',
    helpline: 'Report at scamwatch.gov.au or Cyber.gov.au (IDCARE: 1800 595 160)',
    url: 'https://www.scamwatch.gov.au',
    intro: 'Verified myGov phishing, Linkt toll road SMS traps, AusPost parcel smishing, and fake bond/crypto scams targeting Australian residents.'
  },
  {
    slug: 'uae',
    name: 'UAE',
    flag: '🇦🇪',
    agency: 'Dubai Police eCrime & Abu Dhabi Aman',
    helpline: 'Report at ecrime.ae or dial 901 (Non-Emergency Police)',
    url: 'https://www.ecrime.ae',
    intro: 'Verified Emirates Post customs SMS, Salik toll phishing, UAE Pass verification traps, and WhatsApp bank card scams targeting UAE residents.'
  },
  {
    slug: 'pakistan',
    name: 'Pakistan',
    flag: '🇵🇰',
    agency: 'FIA Cyber Crime Wing (NR3C)',
    helpline: 'Dial 1991 or submit complaints at complaint.fia.gov.pk',
    url: 'https://complaint.fia.gov.pk',
    intro: 'Verified BISP Ehsaas SMS scams, Easypaisa/JazzCash OTP social engineering, fake prize shows, and WhatsApp hijack scams targeting Pakistan.'
  },
  {
    slug: 'global',
    name: 'Global',
    flag: '🌐',
    agency: 'FBI IC3, Interpol & Global Anti-Scam Alliance',
    helpline: 'Use your national cybercrime portal or ic3.gov / econsumer.gov for cross-border fraud',
    url: 'https://www.econsumer.gov',
    intro: 'Cross-border international fraud waves including Pig Butchering crypto romance traps, AI deepfake executive calls, Quishing QR phishing, and Telegram task syndicates.'
  }
];

const FREE_TOOLS = [
  { href: '/link-checker', icon: '🔗', label: 'Link Checker' },
  { href: '/number-lookup', icon: '📞', label: 'Number Lookup' },
  { href: '/email-checker', icon: '📧', label: 'Email Checker' },
  { href: '/job-checker', icon: '💼', label: 'Job Checker' },
  { href: '/crypto-checker', icon: '🪙', label: 'Crypto Checker' },
  { href: '/shop-checker', icon: '🛒', label: 'Shop Checker' },
  { href: '/free-tools', icon: '🛠️', label: 'All 8 Free Tools' },
  { href: '/how-to-check-scam', icon: '📖', label: 'How to Check a Scam' }
];

function countryToSlug(countryName) {
  const lower = String(countryName || 'global').trim().toLowerCase();
  const matched = COUNTRIES.find(c => c.slug === lower || c.name.toLowerCase() === lower);
  return matched ? matched.slug : 'global';
}

function getRelatedScams(scam, count = 6) {
  const sameBoth = SCAMS_DB.filter(s => s.slug !== scam.slug && s.categorySlug === scam.categorySlug && s.country === scam.country);
  const sameCat = SCAMS_DB.filter(s => s.slug !== scam.slug && s.categorySlug === scam.categorySlug && s.country !== scam.country);
  const sameCountry = SCAMS_DB.filter(s => s.slug !== scam.slug && s.categorySlug !== scam.categorySlug && s.country === scam.country);
  const fallback = SCAMS_DB.filter(s => s.slug !== scam.slug);

  const out = [];
  const seen = new Set();
  for (const list of [sameBoth, sameCat, sameCountry, fallback]) {
    for (const item of list) {
      if (!seen.has(item.slug)) {
        seen.add(item.slug);
        out.push(item);
        if (out.length >= count) return out;
      }
    }
  }
  return out;
}

function buildCompleteScampediaDirectoryHtml() {
  return CATEGORIES.map(cat => {
    const items = SCAMS_DB.filter(s => s.categorySlug === cat.slug);
    if (!items.length) return '';
    return `
      <div class="p-4 rounded-2xl bg-slate-50 dark:bg-black/25 border border-slate-200 dark:border-white/10">
        <div class="flex items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-slate-200 dark:border-white/10">
          <a href="/category/${escapeAttr(cat.slug)}" class="font-extrabold text-sm text-navy dark:text-white hover:text-vgreen flex items-center gap-1.5">
            <span>${escapeHtml(cat.icon || '🛡️')}</span><span>${escapeHtml(cat.name)}</span>
          </a>
          <span class="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">${items.length} Scams</span>
        </div>
        <ul class="space-y-1.5 text-xs">
          ${items.map(s => `
            <li class="flex items-start justify-between gap-2">
              <a href="/scam/${escapeAttr(s.slug)}" class="text-slate-700 dark:text-slate-200 hover:text-vgreen font-medium leading-snug">${escapeHtml(s.name)}</a>
              <span class="shrink-0 text-[10px] text-slate-400 font-bold">${escapeHtml(s.country)}</span>
            </li>
          `).join('')}
        </ul>
      </div>
    `;
  }).join('\n');
}

function renderStaticShell({ title, desc, canonicalUrl, ogType = 'website', jsonLdGraph, mainContentHtml, extraScripts = '' }) {
  const jsonLdStr = safeJsonLd({
    '@context': 'https://schema.org',
    '@graph': jsonLdGraph
  });

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeAttr(desc)}" />
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
  <meta name="author" content="IsThisScamOrReal Security Research Desk" />
  <meta name="theme-color" content="#00C853" />
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <link rel="manifest" href="/manifest.json" />
  <link rel="canonical" href="${escapeAttr(canonicalUrl)}" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />

  <meta property="og:type" content="${escapeAttr(ogType)}" />
  <meta property="og:url" content="${escapeAttr(canonicalUrl)}" />
  <meta property="og:title" content="${escapeAttr(title)}" />
  <meta property="og:description" content="${escapeAttr(desc)}" />
  <meta property="og:image" content="${OG_IMAGE}" />
  <meta property="og:image:secure_url" content="${OG_IMAGE}" />
  <meta property="og:image:type" content="image/jpeg" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="IsThisScamOrReal - Free Scam Checker" />
  <meta property="og:site_name" content="IsThisScamOrReal.com" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeAttr(title)}" />
  <meta name="twitter:description" content="${escapeAttr(desc)}" />
  <meta name="twitter:image" content="${OG_IMAGE}" />

  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      darkMode: 'class',
      theme: {
        extend: {
          colors: {
            vgreen: '#00C853',
            vgreenDark: '#00A344',
            navy: '#0A1931'
          },
          fontFamily: {
            sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif']
          }
        }
      }
    };
    try {
      if (localStorage.getItem('scam_checker_dark') === 'true') {
        document.documentElement.classList.add('dark');
      }
    } catch (e) {}
  </script>
  <style>
    body { background-color: #EAFBF0; color: #0A1931; font-family: 'Inter', system-ui, -apple-system, sans-serif; }
    html.dark body { background-color: #061020; color: #F8FAFC; }
    .card3d { box-shadow: 0 18px 40px -15px rgba(10, 25, 49, 0.14); }
  </style>
  <script type="application/ld+json">${jsonLdStr}</script>
</head>
<body class="min-h-screen flex flex-col">
  <header class="sticky top-0 z-40 bg-[#0A1931] text-white border-b border-white/10 shadow-md">
    <div class="max-w-6xl mx-auto px-4 py-3.5 flex items-center justify-between gap-4">
      <a href="/" class="flex items-center gap-2.5 group">
        <span class="w-9 h-9 rounded-xl bg-vgreen flex items-center justify-center text-white font-black text-lg shadow">✓</span>
        <span class="font-extrabold text-base sm:text-lg tracking-tight">IsThisScamOrReal<span class="text-vgreen">.com</span></span>
      </a>
      <nav aria-label="Main navigation" class="hidden md:flex items-center gap-4 text-xs font-bold text-white/85">
        <a href="/" class="hover:text-vgreen transition">⚡ Free Scanner</a>
        <a href="/tools/website-legitimacy-checker" class="hover:text-vgreen transition">🌐 Site Checker</a>
        <a href="/tools/app-legitimacy-checker" class="hover:text-vgreen transition">📱 App Checker</a>
        <a href="/scam-alerts" class="hover:text-vgreen transition">🚨 Scam Alerts</a>
        <a href="/scam-database" class="hover:text-vgreen transition">📚 Scampedia (303+)</a>
        <a href="/report-scam" class="hover:text-vgreen transition">📢 Report Scam</a>
      </nav>
      <div class="flex items-center gap-2">
        <button type="button" onclick="toggleTheme()" aria-label="Toggle dark mode" class="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-sm transition">🌓</button>
        <a href="/" class="bg-vgreen hover:bg-vgreenDark text-white font-extrabold text-xs px-4 py-2 rounded-full transition shadow">Check a Message →</a>
      </div>
    </div>
  </header>

  <main class="flex-1 max-w-5xl w-full mx-auto px-4 py-8 sm:py-10">
    ${mainContentHtml}
  </main>

  <footer class="bg-[#0A1931] text-white/80 mt-12 border-t border-white/10">
    <div class="max-w-6xl mx-auto px-4 py-10 grid sm:grid-cols-2 md:grid-cols-4 gap-8 text-xs">
      <div class="space-y-2.5">
        <a href="/" class="font-extrabold text-base text-white block">IsThisScamOrReal<span class="text-vgreen">.com</span></a>
        <p class="text-white/65 leading-relaxed">Free, 100% client-side scam checker &amp; World Scampedia covering 303+ verified SMS, WhatsApp, phone, email, domain, and crypto scams.</p>
      </div>
      <div>
        <h3 class="font-extrabold text-white uppercase tracking-wider mb-2.5">Free Verification Tools</h3>
        <ul class="space-y-1.5">
          <li><a href="/tools/website-legitimacy-checker" class="hover:text-vgreen transition">🌐 Website Legitimacy Checker</a></li>
          <li><a href="/tools/phishing-email-sms-checker" class="hover:text-vgreen transition">📧 Phishing Email &amp; SMS Checker</a></li>
          <li><a href="/tools/app-legitimacy-checker" class="hover:text-vgreen transition">📱 App Legitimacy Checker</a></li>
          <li><a href="/tools/crypto-investment-scam-checker" class="hover:text-vgreen transition">🪙 Crypto &amp; Task-Scam Checker</a></li>
          ${FREE_TOOLS.slice(0, 4).map(t => `<li><a href="${t.href}" class="hover:text-vgreen transition">${t.icon} ${escapeHtml(t.label)}</a></li>`).join('')}
        </ul>
      </div>
      <div>
        <h3 class="font-extrabold text-white uppercase tracking-wider mb-2.5">Popular Domain Checks</h3>
        <ul class="space-y-1.5">
          <li><a href="/check/public-govdelivery-com" class="hover:text-vgreen transition">🏛️ Is public.govdelivery.com Legit?</a></li>
          <li><a href="/check/erstatement-com" class="hover:text-vgreen transition">🏦 Is erstatement.com Fake?</a></li>
          <li><a href="/check/receivecodes-com" class="hover:text-vgreen transition">📱 Is receivecodes.com Safe?</a></li>
          <li><a href="/check/mycheckfree-com" class="hover:text-vgreen transition">💳 Is mycheckfree.com Legit?</a></li>
          <li><a href="/scam-alerts" class="hover:text-vgreen transition">🚨 Global Scam Alerts</a></li>
          <li><a href="/report-scam" class="hover:text-vgreen transition">📢 Report a Scam Portals</a></li>
        </ul>
      </div>
      <div>
        <h3 class="font-extrabold text-white uppercase tracking-wider mb-2.5">Country Hubs &amp; Trust</h3>
        <ul class="space-y-1.5">
          ${COUNTRIES.slice(0, 6).map(c => `<li><a href="/country/${c.slug}" class="hover:text-vgreen transition">${c.flag} ${escapeHtml(c.name)} Scams</a></li>`).join('')}
          <li class="pt-1.5"><a href="/about" class="hover:text-vgreen transition">About &amp; Methodology</a> • <a href="/privacy-policy" class="hover:text-vgreen transition">Privacy</a> • <a href="/terms" class="hover:text-vgreen transition">Terms</a></li>
        </ul>
      </div>
    </div>
    <div class="border-t border-white/10 py-4 text-center text-[11px] text-white/50">
      © 2026 IsThisScamOrReal.com • Sources: Wikipedia, FBI IC3, FTC, Action Fraud UK, I4C India, Scamwatch Australia • Educational &amp; Consumer Safety Resource
    </div>
  </footer>

  <script src="/scam-intel-data.js"></script>
  <script>
    function toggleTheme() {
      const isDark = document.documentElement.classList.toggle('dark');
      try { localStorage.setItem('scam_checker_dark', isDark ? 'true' : 'false'); } catch (e) {}
    }
    ${extraScripts}
  </script>
</body>
</html>`;
}

// ---------------------------------------------------------------------------
// 1. Pre-render 16 core SPA routes in dist/*.html
// ---------------------------------------------------------------------------
const routes = [
  {
    file: 'scam-database.html',
    viewId: 'view-scam-database',
    canonicalPath: 'scam-database',
    title: 'World Scampedia (2026) - 300+ Verified SMS, Link, Phone & Crypto Scams | IsThisScamOrReal.com',
    desc: 'Search 300+ verified global scams sourced from Wikipedia, FBI IC3, FTC, Action Fraud UK, I4C India, and Scamwatch Australia with red flags and helplines.',
    injectFullDirectory: true
  },
  {
    file: 'blog.html',
    viewId: 'view-blog',
    canonicalPath: 'blog',
    title: 'Security & Scam Prevention Blog (2026 Guides) - Spot Online Fraud | IsThisScamOrReal.com',
    desc: 'Fact-checked guides on India Post/USPS customs parcel scams, Telegram YouTube liking jobs, bank KYC phishing, toll smishing, Digital Arrest calls, and crypto traps.'
  },
  {
    file: 'how-to-check-scam.html',
    viewId: 'view-how-to-check-scam',
    canonicalPath: 'how-to-check-scam',
    title: 'How to Check if Any Message, Link, Call or Email Is a Scam (2026 Guide) | IsThisScamOrReal.com',
    desc: 'Complete comparison table and step-by-step checklist to verify suspicious SMS, WhatsApp messages, sender headers, lookalike domains, and urgent OTP requests.'
  },
  {
    file: 'link-checker.html',
    viewId: 'view-link-checker',
    canonicalPath: 'link-checker',
    title: 'Free Link Checker - Check If a URL or Website Link Is Safe | IsThisScamOrReal.com',
    desc: 'Paste any URL, QR link, or shortened link (bit.ly, tinyurl) to check for phishing, typosquatting, and fake banking or delivery domains instantly.'
  },
  {
    file: 'number-lookup.html',
    viewId: 'view-number-lookup',
    canonicalPath: 'number-lookup',
    title: 'Free Scam Phone Number Lookup - Check Unknown Callers & WhatsApp Codes | IsThisScamOrReal.com',
    desc: 'Verify unknown callers, suspicious international WhatsApp country codes (+92, +62, +84), and fake police or bank officer numbers before calling back.'
  },
  {
    file: 'email-checker.html',
    viewId: 'view-email-checker',
    canonicalPath: 'email-checker',
    title: 'Free Email Scam Checker - Verify Sender Address, Subject & Body | IsThisScamOrReal.com',
    desc: 'Analyze suspicious emails, fake Geek Squad/PayPal/Amazon invoices, and account suspension threats with our 3-field Email Phishing Checker.'
  },
  {
    file: 'job-checker.html',
    viewId: 'view-job-checker',
    canonicalPath: 'job-checker',
    title: 'Job Offer Scam Scanner - Spot Fake Telegram & Work-From-Home Jobs | IsThisScamOrReal.com',
    desc: 'Check if a remote work-from-home offer, Telegram task, or YouTube video-liking job is legitimate or an advance-fee fraud syndicate.'
  },
  {
    file: 'crypto-checker.html',
    viewId: 'view-crypto-checker',
    canonicalPath: 'crypto-checker',
    title: 'Free Crypto & Investment Scam Checker - Spot Pig Butchering & Ponzi Apps | IsThisScamOrReal.com',
    desc: 'Check suspicious crypto trading platforms, Bitcoin cloud mining websites, wallet addresses, and WhatsApp VIP stock groups for fraud indicators.'
  },
  {
    file: 'shop-checker.html',
    viewId: 'view-shop-checker',
    canonicalPath: 'shop-checker',
    title: 'Free Online Shop Checker - Is This Website or Store Legit or a Scam? | IsThisScamOrReal.com',
    desc: 'Verify unfamiliar online stores, 90% off Instagram warehouse clearance ads, and e-commerce links before entering your card or UPI details.'
  },
  {
    file: 'free-tools.html',
    viewId: 'view-free-tools',
    canonicalPath: 'free-tools',
    title: '8 Free Online Scam Detection Tools - Check Messages, Links, Numbers & Emails | IsThisScamOrReal.com',
    desc: 'Access all 8 client-side scam verification tools: WhatsApp/SMS Scanner, Link Checker, Number Lookup, Email Checker, Job Scan, Shop Checker, Crypto Alert & Company Check.'
  },
  {
    file: 'about.html',
    viewId: 'view-about',
    canonicalPath: 'about',
    title: 'About IsThisScamOrReal.com - 5-Layer Methodology & Editorial Policy',
    desc: 'Learn how our 5-Layer Scam Detection Engine works, our E-E-A-T editorial verification standards, and our official data sources (FBI IC3, FTC, I4C, Action Fraud).'
  },
  {
    file: 'privacy-policy.html',
    viewId: 'view-privacy',
    canonicalPath: 'privacy-policy',
    title: 'Privacy Policy & Zero-Data-Logging Guarantee | IsThisScamOrReal.com',
    desc: 'Read our 100% client-side privacy policy. IsThisScamOrReal.com never logs, stores, or sells your pasted messages, phone numbers, or emails.'
  },
  {
    file: 'privacy.html',
    viewId: 'view-privacy',
    canonicalPath: 'privacy-policy',
    title: 'Privacy Policy & Zero-Data-Logging Guarantee | IsThisScamOrReal.com',
    desc: 'Read our 100% client-side privacy policy. IsThisScamOrReal.com never logs, stores, or sells your pasted messages, phone numbers, or emails.'
  },
  {
    file: 'terms.html',
    viewId: 'view-terms',
    canonicalPath: 'terms',
    title: 'Terms of Service & Legal Disclaimer | IsThisScamOrReal.com',
    desc: 'Review the terms of service, educational purpose notice, and non-affiliation disclaimer for IsThisScamOrReal.com.'
  },
  {
    file: 'disclaimer.html',
    viewId: 'view-terms',
    canonicalPath: 'terms',
    title: 'Terms of Service & Legal Disclaimer | IsThisScamOrReal.com',
    desc: 'Review the terms of service, educational purpose notice, and non-affiliation disclaimer for IsThisScamOrReal.com.'
  },
  {
    file: 'backlink-outreach.html',
    viewId: 'view-backlink-outreach',
    canonicalPath: 'backlink-outreach',
    title: 'Press & Media Kit - Embed Free Scam Checker Widget | IsThisScamOrReal.com',
    desc: 'Free embeddable scam checker widget, press badges, and cybersecurity awareness resources for journalists, educators, and NGOs.',
    robots: 'noindex, follow'
  }
];

const fullDirectoryHtml = buildCompleteScampediaDirectoryHtml();

for (const route of routes) {
  const fullUrl = `${BASE_URL}/${route.canonicalPath}`;
  let pageHtml = baseHtml;

  pageHtml = pageHtml.replace(/<title>.*?<\/title>/, `<title>${escapeHtml(route.title)}</title>`);
  pageHtml = pageHtml.replace(
    /<meta name="description" id="metaDescTag" content="[^"]*" \/>/,
    `<meta name="description" id="metaDescTag" content="${escapeAttr(route.desc)}" />`
  );
  pageHtml = pageHtml.replace(
    /<link rel="canonical" id="canonicalLinkTag" href="[^"]*" \/>/,
    `<link rel="canonical" id="canonicalLinkTag" href="${fullUrl}" />`
  );
  if (route.robots) {
    pageHtml = pageHtml.replace(
      /<meta name="robots" id="metaRobotsTag" content="[^"]*" \/>/,
      `<meta name="robots" id="metaRobotsTag" content="${escapeAttr(route.robots)}" />`
    );
  }
  pageHtml = pageHtml.replace(
    /<meta property="og:url" id="ogUrlTag" content="[^"]*">/,
    `<meta property="og:url" id="ogUrlTag" content="${fullUrl}">`
  );
  pageHtml = pageHtml.replace(
    /<meta property="og:title" id="ogTitleTag" content="[^"]*">/,
    `<meta property="og:title" id="ogTitleTag" content="${escapeAttr(route.title)}">`
  );
  pageHtml = pageHtml.replace(
    /<meta property="og:description" id="ogDescTag" content="[^"]*">/,
    `<meta property="og:description" id="ogDescTag" content="${escapeAttr(route.desc)}">`
  );
  pageHtml = pageHtml.replace(
    /<meta name="twitter:title" id="twTitleTag" content="[^"]*">/,
    `<meta name="twitter:title" id="twTitleTag" content="${escapeAttr(route.title)}">`
  );
  pageHtml = pageHtml.replace(
    /<meta name="twitter:description" id="twDescTag" content="[^"]*">/,
    `<meta name="twitter:description" id="twDescTag" content="${escapeAttr(route.desc)}">`
  );

  pageHtml = pageHtml.replace(
    '<div id="view-home" class="view-section">',
    '<div id="view-home" class="view-section hidden">'
  );
  pageHtml = pageHtml.replace(
    `<div id="${route.viewId}" class="view-section hidden">`,
    `<div id="${route.viewId}" class="view-section">`
  );

  if (route.injectFullDirectory) {
    pageHtml = pageHtml.replace('<!-- SCAMPEDIA_FULL_DIRECTORY_SLOT -->', fullDirectoryHtml);
  }

  const breadcrumbJson = safeJsonLd({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
      { '@type': 'ListItem', position: 2, name: route.title.split('|')[0].trim(), item: fullUrl }
    ]
  });
  pageHtml = pageHtml.replace(
    '<script id="dynamicJsonLd" type="application/ld+json"></script>',
    `<script id="dynamicJsonLd" type="application/ld+json">${breadcrumbJson}</script>`
  );

  fs.writeFileSync(path.join(distDir, route.file), pageHtml, 'utf-8');
}

// ---------------------------------------------------------------------------
// 2. Pre-render 10 Category Hub Pages (dist/category/<slug>.html)
// ---------------------------------------------------------------------------
const categoryDir = path.join(distDir, 'category');
fs.mkdirSync(categoryDir, { recursive: true });

for (const cat of CATEGORIES) {
  const catScams = SCAMS_DB.filter(s => s.categorySlug === cat.slug);
  const canonicalUrl = `${BASE_URL}/category/${cat.slug}`;
  const title = `${cat.name} Scams (2026 Archive: ${catScams.length} Verified Threats) | IsThisScamOrReal.com`;
  const desc = `Browse ${catScams.length} verified ${cat.name} scams in World Scampedia. Inspect real phishing examples, red flags, danger scores, and official cybercrime reporting helplines.`;

  const jsonLdGraph = [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'World Scampedia', item: `${BASE_URL}/scam-database` },
        { '@type': 'ListItem', position: 3, name: cat.name, item: canonicalUrl }
      ]
    },
    {
      '@type': 'CollectionPage',
      name: `${cat.name} Scams Archive`,
      description: desc,
      url: canonicalUrl,
      numberOfItems: catScams.length,
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: catScams.slice(0, 50).map((s, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: s.name,
          url: `${BASE_URL}/scam/${s.slug}`
        }))
      }
    }
  ];

  const mainContentHtml = `
    <div class="bg-white dark:bg-[#0E1E38] rounded-[24px] p-6 sm:p-10 card3d border border-slate-100 dark:border-white/10 space-y-8">
      <nav aria-label="Breadcrumb" class="text-xs font-bold text-slate-400 flex flex-wrap items-center gap-1.5">
        <a href="/" class="hover:text-vgreen">Home</a>
        <span>›</span>
        <a href="/scam-database" class="hover:text-vgreen">World Scampedia</a>
        <span>›</span>
        <span class="text-navy dark:text-emerald-400">${escapeHtml(cat.name)}</span>
      </nav>

      <div class="border-b border-slate-100 dark:border-white/10 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span class="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-widest text-vgreen uppercase bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1 rounded-full border border-emerald-200 dark:border-emerald-800">
            ${escapeHtml(cat.icon || '🛡️')} CATEGORY HUB • ${catScams.length} VERIFIED SCAMS
          </span>
          <h1 class="text-2xl sm:text-4xl font-extrabold text-navy dark:text-white mt-3">${escapeHtml(cat.name)} Scams (2026 Database)</h1>
          <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-2 max-w-3xl leading-relaxed">${escapeHtml(desc)}</p>
        </div>
        <a href="/" class="bg-vgreen hover:bg-vgreenDark text-white font-extrabold text-xs px-5 py-3 rounded-full transition shadow shrink-0 text-center">⚡ Scan Suspicious Message</a>
      </div>

      <section aria-label="${escapeAttr(cat.name)} Scam Entries">
        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          ${catScams.map(s => `
            <article class="rounded-2xl p-5 bg-slate-50 dark:bg-black/25 border border-slate-200 dark:border-white/10 flex flex-col justify-between hover:border-vgreen transition">
              <div>
                <div class="flex items-center justify-between gap-2 text-[10px] font-extrabold mb-2">
                  <span class="px-2 py-0.5 rounded-full bg-navy text-white">${escapeHtml(s.country)} • ${escapeHtml(s.year)}</span>
                  <span class="px-2 py-0.5 rounded-full bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300">Risk ${escapeHtml(s.score)}/100</span>
                </div>
                <h2 class="font-extrabold text-sm sm:text-base text-navy dark:text-white leading-snug">
                  <a href="/scam/${escapeAttr(s.slug)}" class="hover:text-vgreen transition">${escapeHtml(s.icon || '⚠️')} ${escapeHtml(s.name)}</a>
                </h2>
                <p class="text-xs text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">${escapeHtml(s.desc)}</p>
                <p class="mt-2.5 p-2.5 rounded-xl bg-white dark:bg-black/30 border border-slate-200 dark:border-white/10 text-[11px] italic text-slate-500 dark:text-slate-300 line-clamp-2">“${escapeHtml(s.sampleMsg)}”</p>
              </div>
              <div class="mt-4 pt-3 border-t border-slate-200 dark:border-white/10 flex items-center justify-between text-xs font-bold">
                <span class="text-[10px] text-slate-400">${escapeHtml(s.source || 'Verified Agency')}</span>
                <a href="/scam/${escapeAttr(s.slug)}" class="text-vgreen hover:underline font-extrabold">Full Breakdown →</a>
              </div>
            </article>
          `).join('')}
        </div>
      </section>

      <section class="pt-6 border-t border-slate-100 dark:border-white/10 space-y-4">
        <h2 class="text-sm font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">Browse Other Scam Categories</h2>
        <div class="flex flex-wrap gap-2 text-xs">
          ${CATEGORIES.filter(c => c.slug !== cat.slug).map(c => `
            <a href="/category/${escapeAttr(c.slug)}" class="px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-black/25 border border-slate-200 dark:border-white/10 hover:border-vgreen font-bold text-navy dark:text-white transition">${escapeHtml(c.icon)} ${escapeHtml(c.name)}</a>
          `).join('')}
        </div>
      </section>
    </div>
  `;

  const html = renderStaticShell({ title, desc, canonicalUrl, jsonLdGraph, mainContentHtml });
  fs.writeFileSync(path.join(categoryDir, `${cat.slug}.html`), html, 'utf-8');
}

// ---------------------------------------------------------------------------
// 3. Pre-render 8 Country Hub Pages (dist/country/<slug>.html)
// ---------------------------------------------------------------------------
const countryDir = path.join(distDir, 'country');
fs.mkdirSync(countryDir, { recursive: true });

for (const c of COUNTRIES) {
  const exactScams = SCAMS_DB.filter(s => String(s.country || '').trim().toLowerCase() === c.name.toLowerCase());
  const globalSupplemental = c.slug === 'global'
    ? []
    : SCAMS_DB.filter(s => String(s.country || '').trim().toLowerCase() === 'global' && (s.isLatest || String(s.year) === '2026')).slice(0, 12);

  const canonicalUrl = `${BASE_URL}/country/${c.slug}`;
  const title = `Latest Scams in ${c.name} (2026) - Verified SMS, Call & Online Fraud | IsThisScamOrReal.com`;
  const desc = `Explore ${exactScams.length}+ verified scams targeting ${c.name} citizens. Inspect sample messages, red flags, and official ${c.agency} reporting helplines.`;

  const combinedForSchema = [...exactScams, ...globalSupplemental];
  const jsonLdGraph = [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'World Scampedia', item: `${BASE_URL}/scam-database` },
        { '@type': 'ListItem', position: 3, name: `${c.name} Scams`, item: canonicalUrl }
      ]
    },
    {
      '@type': 'CollectionPage',
      name: `Latest Scams in ${c.name} (2026)`,
      description: desc,
      url: canonicalUrl,
      numberOfItems: combinedForSchema.length,
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: combinedForSchema.slice(0, 50).map((s, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: s.name,
          url: `${BASE_URL}/scam/${s.slug}`
        }))
      }
    }
  ];

  const renderCard = s => `
    <article class="rounded-2xl p-5 bg-slate-50 dark:bg-black/25 border border-slate-200 dark:border-white/10 flex flex-col justify-between hover:border-vgreen transition">
      <div>
        <div class="flex items-center justify-between gap-2 text-[10px] font-extrabold mb-2">
          <span class="px-2 py-0.5 rounded-full bg-navy text-white">${escapeHtml(s.category)} • ${escapeHtml(s.year)}</span>
          <span class="px-2 py-0.5 rounded-full bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300">Risk ${escapeHtml(s.score)}/100</span>
        </div>
        <h3 class="font-extrabold text-sm sm:text-base text-navy dark:text-white leading-snug">
          <a href="/scam/${escapeAttr(s.slug)}" class="hover:text-vgreen transition">${escapeHtml(s.icon || '⚠️')} ${escapeHtml(s.name)}</a>
        </h3>
        <p class="text-xs text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">${escapeHtml(s.desc)}</p>
      </div>
      <div class="mt-4 pt-3 border-t border-slate-200 dark:border-white/10 flex items-center justify-between text-xs font-bold">
        <a href="/category/${escapeAttr(s.categorySlug)}" class="text-[11px] text-slate-500 hover:text-vgreen">${escapeHtml(s.categoryName || s.category)}</a>
        <a href="/scam/${escapeAttr(s.slug)}" class="text-vgreen hover:underline font-extrabold">Full Breakdown →</a>
      </div>
    </article>
  `;

  const mainContentHtml = `
    <div class="bg-white dark:bg-[#0E1E38] rounded-[24px] p-6 sm:p-10 card3d border border-slate-100 dark:border-white/10 space-y-8">
      <nav aria-label="Breadcrumb" class="text-xs font-bold text-slate-400 flex flex-wrap items-center gap-1.5">
        <a href="/" class="hover:text-vgreen">Home</a>
        <span>›</span>
        <a href="/scam-database" class="hover:text-vgreen">World Scampedia</a>
        <span>›</span>
        <span class="text-navy dark:text-emerald-400">${c.flag} ${escapeHtml(c.name)} Scams</span>
      </nav>

      <div class="border-b border-slate-100 dark:border-white/10 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span class="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-widest text-vgreen uppercase bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1 rounded-full border border-emerald-200 dark:border-emerald-800">
            ${c.flag} COUNTRY FRAUD HUB • ${exactScams.length} LOCAL THREAT PROFILES
          </span>
          <h1 class="text-2xl sm:text-4xl font-extrabold text-navy dark:text-white mt-3">Latest Scams in ${escapeHtml(c.name)} (2026 Alerts)</h1>
          <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-2 max-w-3xl leading-relaxed">${escapeHtml(c.intro)}</p>
        </div>
        <a href="/" class="bg-vgreen hover:bg-vgreenDark text-white font-extrabold text-xs px-5 py-3 rounded-full transition shadow shrink-0 text-center">⚡ Check Any Message Free</a>
      </div>

      <div class="p-5 rounded-2xl bg-[#0A1931] text-white border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span class="text-[11px] font-extrabold uppercase tracking-wider text-emerald-300">🏛️ OFFICIAL ${escapeHtml(c.name.toUpperCase())} CYBERCRIME HELPLINE</span>
          <h2 class="text-base sm:text-lg font-extrabold mt-1">${escapeHtml(c.agency)}</h2>
          <p class="text-xs text-white/80 mt-1">${escapeHtml(c.helpline)}</p>
        </div>
        <a href="${escapeAttr(c.url)}" target="_blank" rel="noopener noreferrer" class="bg-vgreen hover:bg-vgreenDark text-white font-extrabold text-xs px-4 py-2.5 rounded-full transition shrink-0 text-center">Official Portal ↗</a>
      </div>

      <section aria-label="${escapeAttr(c.name)} Scams List" class="space-y-4">
        <h2 class="text-lg sm:text-xl font-extrabold text-navy dark:text-white">Reported Scams in ${escapeHtml(c.name)} (${exactScams.length})</h2>
        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          ${exactScams.map(renderCard).join('')}
        </div>
      </section>

      ${globalSupplemental.length > 0 ? `
        <section aria-label="Global 2026 Cross-Border Scams Affecting ${escapeAttr(c.name)}" class="pt-6 border-t border-slate-100 dark:border-white/10 space-y-4">
          <h2 class="text-lg sm:text-xl font-extrabold text-navy dark:text-white">Global 2026 Cross-Border Scams Also Targeting ${escapeHtml(c.name)}</h2>
          <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            ${globalSupplemental.map(renderCard).join('')}
          </div>
        </section>
      ` : ''}

      <section class="pt-6 border-t border-slate-100 dark:border-white/10 space-y-4">
        <h2 class="text-sm font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">Other Country &amp; Regional Fraud Hubs</h2>
        <div class="flex flex-wrap gap-2 text-xs">
          ${COUNTRIES.filter(other => other.slug !== c.slug).map(other => `
            <a href="/country/${other.slug}" class="px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-black/25 border border-slate-200 dark:border-white/10 hover:border-vgreen font-bold text-navy dark:text-white transition">${other.flag} ${escapeHtml(other.name)} Scams</a>
          `).join('')}
        </div>
      </section>
    </div>
  `;

  const html = renderStaticShell({ title, desc, canonicalUrl, jsonLdGraph, mainContentHtml });
  fs.writeFileSync(path.join(countryDir, `${c.slug}.html`), html, 'utf-8');
}

// ---------------------------------------------------------------------------
// 4. Pre-render ALL 303+ Scam Detail Pages (dist/scam/<slug>.html)
// ---------------------------------------------------------------------------
const scamDir = path.join(distDir, 'scam');
fs.mkdirSync(scamDir, { recursive: true });

const SCAM_SEO_OVERRIDES = {
  'the-pigeon-drop-confidence-trick-classic': {
    title: 'Pigeon Drop Scam Explained: How It Works, Examples & How to Protect Yourself | IsThisScamOrReal.com',
    h1: 'Pigeon Drop Scam Explained: How It Works, Examples & How to Protect Yourself',
    desc: 'VERDICT: SCAM. Comprehensive breakdown of the classic Pigeon Drop street confidence trick. Learn how swindlers use found money as bait, spot the collateral trap, and protect your cash.',
    badge: '🚨 VERDICT: CLASSIC CONFIDENCE TRICK (SCAM)',
    answer: 'The Pigeon Drop is a 100% fraudulent street confidence scheme. Con artists pretend to find a lost envelope stuffed with cash and trick marks into handing over their own money or jewelry as "good faith collateral" while a fake claim is made, leaving the victim holding an envelope of worthless paper.',
    steps: [
      'Never hand over your own money or valuables to strangers as "good faith collateral".',
      'If someone claims to have found cash on the street, direct them to turn it over to local police.',
      'Walk away immediately — any scheme involving splitting found money with strangers is an active con.'
    ]
  },
  'netflix-streaming-subscription-suspension-phishing-2025': {
    title: 'FAKE: Netflix Subscription Suspension SMS/Email Scam (2026 Alert & Examples) | IsThisScamOrReal.com',
    h1: 'FAKE: Netflix Subscription Suspension SMS/Email Scam (2026 Alert & Examples)',
    desc: 'VERDICT: FAKE. Netflix subscription suspension emails and payment declined SMS alerts are phishing scams designed to harvest credit cards and passwords. Spot red flags and real examples.',
    badge: '🚨 VERDICT: FAKE / PHISHING SCAM',
    answer: 'Emails and SMS texts claiming your Netflix membership is suspended or payment was declined are 100% fake phishing scams. Cybercriminals use lookalike domains (.top/.xyz) to steal credit card numbers, CVVs, and passwords.',
    steps: [
      'Do NOT tap links inside unexpected text messages or emails claiming Netflix payment failure.',
      'Open the official Netflix mobile/TV app or navigate manually to netflix.com to verify your billing status.',
      'If card numbers were submitted, freeze your card instantly in your banking app and notify your bank fraud desk.'
    ]
  },
  'federal-government-free-grant-award-notification-scam-2025': {
    title: 'SCAM: Federal Government Free Grant Notification — How to Spot & Report It | IsThisScamOrReal.com',
    h1: 'SCAM: Federal Government Free Grant Notification — How to Spot & Report It',
    desc: 'VERDICT: SCAM. Federal government agencies never call or message citizens awarding unsolicited cash grants requiring an upfront processing fee. Learn how to spot fake grant notices and report them.',
    badge: '🚨 VERDICT: GOVERNMENT IMPERSONATION SCAM',
    answer: 'Calls, SMS texts, and Facebook messages claiming you have been selected for an $8,500–$15,000 "free federal government grant" requiring a $250 upfront fee are 100% scams. The U.S. government never awards unsolicited personal cash grants.',
    steps: [
      'Hang up or delete the message immediately — the US government never awards unsolicited grants over phone or social media.',
      'Check legitimate government grant opportunities exclusively at grants.gov (never pay fees to receive grants).',
      'Report fraudulent grant callers and impostor numbers directly to the FTC at ReportFraud.ftc.gov.'
    ]
  },
  'whatsapp-redelivery-scam-australia': {
    title: 'FAKE: WhatsApp Australia Post Redelivery Scam (2026 AusPost Alert) | IsThisScamOrReal.com',
    h1: 'FAKE: WhatsApp Australia Post Redelivery Scam (2026 AusPost Alert)',
    desc: 'VERDICT: FAKE. Fraudulent WhatsApp and SMS alerts claiming an AusPost parcel has an incorrect address are phishing scams designed to steal credit cards. Spot red flags & Scamwatch advice.',
    badge: '🚨 VERDICT: AUSPOST PARCEL PHISHING (SCAM)',
    answer: 'WhatsApp messages and SMS alerts claiming an Australia Post package could not be delivered due to an incomplete address are 100% phishing scams. AusPost never contacts recipients on WhatsApp demanding urgent credit card fees.',
    steps: [
      'Never click tracking or re-delivery links sent via WhatsApp or unverified mobile numbers.',
      'Track incoming packages exclusively via the official AusPost app or directly at auspost.com.au.',
      'Report the scam message to Scamwatch Australia (scamwatch.gov.au) and forward SMS texts to 7726.'
    ]
  },
  'whatsapp-sim-swap-scam-australia': {
    title: 'SCAM: WhatsApp SIM Swap & Telco Hijack Warning Australia (2026 Alert) | IsThisScamOrReal.com',
    h1: 'SCAM: WhatsApp SIM Swap & Telco Hijack Warning Australia (2026 Alert)',
    desc: 'VERDICT: SCAM. Scammers impersonate Telstra, Optus, and Vodafone on WhatsApp claiming SIM expiration to steal mobile porting codes. Learn how to protect your mobile number.',
    badge: '🚨 VERDICT: SIM SWAP & IDENTITY THEFT SCAM',
    answer: 'Urgent WhatsApp and SMS messages claiming your Telstra, Optus, or Vodafone SIM card is expiring or migrating are identity theft traps. Scammers trick victims into sharing OTPs to take over their mobile number and drain bank accounts.',
    steps: [
      'Never disclose SMS verification codes, porting authorization PINs, or Medicare numbers over WhatsApp or phone.',
      'If your phone unexpectedly loses service in a normal area, contact your telco immediately from another line.',
      'Contact your Australian bank fraud team and IDCARE (1800 595 160) if unauthorized SIM swap is suspected.'
    ]
  },
  'whatsapp-instant-loan-scam-australia': {
    title: 'SCAM: WhatsApp Instant Loan & Fast Cash Offers in Australia (2026 Alert) | IsThisScamOrReal.com',
    h1: 'SCAM: WhatsApp Instant Loan & Fast Cash Offers in Australia (2026 Alert)',
    desc: 'VERDICT: SCAM. Unsolicited WhatsApp messages promising pre-approved loans with no credit checks are advance-fee frauds demanding upfront PayID deposits. Inspect ASIC warnings.',
    badge: '🚨 VERDICT: PREDATORY LOAN ADVANCE-FEE FRAUD',
    answer: 'Unsolicited WhatsApp loan offers promising $5,000–$50,000 AUD with zero credit checks are advance-fee scams. Fraudsters steal upfront "insurance deposits" and identity documents without ever providing any loan.',
    steps: [
      'Check the ASIC Professional Registers at asic.gov.au to confirm if a lender holds a valid Australian Credit Licence.',
      'Never transfer upfront insurance or clearance fees via PayID, gift cards, or crypto to receive a loan.',
      'Report illegal unlicensed lenders and fraudulent WhatsApp loan offers to Scamwatch and ASIC.'
    ]
  }
};

for (const scam of SCAMS_DB) {
  const canonicalUrl = `${BASE_URL}/scam/${scam.slug}`;
  const catSlug = scam.categorySlug || 'phishing-message';
  const catObj = CATEGORIES.find(c => c.slug === catSlug);
  const catName = catObj ? catObj.name : (scam.categoryName || scam.category || 'Scam Alert');
  const countrySlug = countryToSlug(scam.country);
  const countryObj = COUNTRIES.find(c => c.slug === countrySlug) || COUNTRIES[COUNTRIES.length - 1];

  const override = SCAM_SEO_OVERRIDES[scam.slug];
  const title = override ? override.title : `${scam.name} (${scam.year}) - Red Flags, Example & How to Report | IsThisScamOrReal.com`;
  const h1Text = override ? override.h1 : scam.name;
  const desc = override ? override.desc : `${scam.desc} Inspect how ${scam.name} works, red flags checklist, real-world sample text, and official ${scam.country} reporting helplines.`;
  const riskLabel = Number(scam.score) >= 85 ? 'CRITICAL RISK' : Number(scam.score) >= 70 ? 'HIGH RISK' : 'MODERATE RISK';
  const verdictBadgeText = override ? override.badge : `🚨 VERDICT: CONFIRMED SCAM / FRAUD (${riskLabel})`;
  const instantAnswerText = override
    ? override.answer
    : `${scam.name} is a verified, active scam (${riskLabel}) documented in ${scam.country}. ${scam.desc} Legitimate organizations never demand immediate payments, OTPs, or remote software installation via unsolicited messages.`;
  const verdictSteps = override
    ? override.steps
    : [
        'Do NOT click links, download files, or send money/codes to the sender.',
        'Verify directly by opening the official company app or typing its verified URL manually.',
        'If money or credentials were sent, notify your bank fraud desk immediately within the Golden Hour.'
      ];

  const redFlags = Array.isArray(scam.redFlags) && scam.redFlags.length > 0
    ? scam.redFlags
    : [
        'Creates artificial urgency or panic demanding immediate payment or action.',
        'Uses unofficial sender IDs, personal mobile numbers, or lookalike URLs.',
        'Requests OTPs, UPI PINs, gift cards, crypto transfers, or remote-access apps.'
      ];

  const actions = Array.isArray(scam.kyaKarein) && scam.kyaKarein.length > 0
    ? scam.kyaKarein
    : [
        'Do NOT click any link, download APK files, or share OTPs/PINs.',
        'Block and report the sender immediately on your phone or messaging app.',
        'If money was sent, contact your bank fraud desk and file a report at your official national cybercrime portal.'
      ];

  const howItWorks = scam.kaiseHotaHai ||
    '1. Scammers send targeted SMS, WhatsApp, email, or phone lures impersonating a trusted organization.\n2. Victims are pressured with fear, urgency, or guaranteed profits to click a fake link or authorize a payment.\n3. Stolen credentials or transferred funds are rapidly routed through mule accounts.';

  const relatedScams = getRelatedScams(scam, 6);
  const checkUrl = `/?check=${encodeURIComponent(scam.sampleMsg || scam.name)}`;
  const waShareUrl = `https://wa.me/?text=${encodeURIComponent(
    `🚨 SCAM ALERT: ${scam.name} (Risk ${scam.score}/100)\n\nExample lure:\n"${scam.sampleMsg}"\n\nSee red flags & how to report:\n${canonicalUrl}`
  )}`;

  const jsonLdGraph = [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'World Scampedia', item: `${BASE_URL}/scam-database` },
        { '@type': 'ListItem', position: 3, name: catName, item: `${BASE_URL}/category/${catSlug}` },
        { '@type': 'ListItem', position: 4, name: scam.name, item: canonicalUrl }
      ]
    },
    {
      '@type': 'Article',
      headline: h1Text,
      description: desc,
      image: OG_IMAGE,
      author: {
        '@type': 'Organization',
        name: 'IsThisScamOrReal Security Research Desk',
        url: `${BASE_URL}/about`
      },
      publisher: {
        '@type': 'Organization',
        name: 'IsThisScamOrReal.com',
        url: `${BASE_URL}/`,
        logo: { '@type': 'ImageObject', url: OG_IMAGE }
      },
      datePublished: '2026-01-15',
      dateModified: LAST_MOD,
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': canonicalUrl
      }
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: `Is "${scam.name}" real or a scam?`,
          acceptedAnswer: {
            '@type': 'Answer',
            text: `${scam.name} is a verified ${riskLabel.toLowerCase()} scam (${scam.score}/100 danger score) documented in ${scam.country}. ${scam.desc}`
          }
        },
        {
          '@type': 'Question',
          name: `How does ${scam.name} work?`,
          acceptedAnswer: {
            '@type': 'Answer',
            text: howItWorks.replace(/\n+/g, ' ')
          }
        },
        {
          '@type': 'Question',
          name: `What should I do if I receive a ${scam.name} message or call?`,
          acceptedAnswer: {
            '@type': 'Answer',
            text: actions.join(' ')
          }
        }
      ]
    }
  ];

  const mainContentHtml = `
    <article class="bg-white dark:bg-[#0E1E38] rounded-[24px] p-6 sm:p-10 card3d border border-slate-100 dark:border-white/10 space-y-7">
      <!-- Breadcrumbs -->
      <nav aria-label="Breadcrumb" class="text-xs font-bold text-slate-400 flex flex-wrap items-center gap-1.5">
        <a href="/" class="hover:text-vgreen">Home</a>
        <span>›</span>
        <a href="/scam-database" class="hover:text-vgreen">World Scampedia</a>
        <span>›</span>
        <a href="/category/${escapeAttr(catSlug)}" class="hover:text-vgreen">${escapeHtml(catName)}</a>
        <span>›</span>
        <span class="text-navy dark:text-emerald-400">${escapeHtml(scam.name)}</span>
      </nav>

      <!-- Scam Header & Threat Score -->
      <header class="pb-6 border-b border-slate-100 dark:border-white/10 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-[11px] font-extrabold">
          <span class="px-2.5 py-1 rounded-full bg-red-600 text-white">${escapeHtml(scam.year)}${scam.isLatest ? ' • LATEST WAVE' : ''}</span>
          <a href="/country/${countrySlug}" class="px-2.5 py-1 rounded-full bg-navy text-white hover:bg-vgreen transition">${countryObj.flag} ${escapeHtml(scam.country)}</a>
          <a href="/category/${escapeAttr(catSlug)}" class="px-2.5 py-1 rounded-full bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-200 hover:bg-vgreen hover:text-white transition">${escapeHtml(catName)}</a>
          <span class="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">🏛️ Source: ${escapeHtml(scam.source || 'Verified Cyber Agency')}</span>
          <span class="px-2.5 py-1 rounded-full bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300">🚨 Risk Score: ${escapeHtml(scam.score)}/100 (${riskLabel})</span>
        </div>

        <div class="flex items-start gap-3.5">
          <span class="text-3xl sm:text-5xl shrink-0 p-3 rounded-2xl bg-slate-50 dark:bg-black/30 border border-slate-200 dark:border-white/10">${escapeHtml(scam.icon || '⚠️')}</span>
          <div>
            <h1 class="text-2xl sm:text-4xl font-extrabold text-navy dark:text-white leading-tight">${escapeHtml(h1Text)}</h1>
            <p class="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">${escapeHtml(scam.desc)}</p>
          </div>
        </div>

        <div class="pt-1">
          <div class="flex justify-between text-xs font-extrabold mb-1">
            <span class="text-slate-500 dark:text-slate-400">Verified Threat Danger Level</span>
            <span class="text-red-600 dark:text-red-400">${escapeHtml(scam.score)} / 100 — ${riskLabel}</span>
          </div>
          <div class="h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
            <div class="h-full bg-red-600 rounded-full" style="width: ${Math.min(100, Math.max(10, Number(scam.score) || 90))}%"></div>
          </div>
        </div>
      </header>

      <!-- Above-the-Fold Instant Verdict Box -->
      <section aria-labelledby="instant-verdict-heading" class="p-5 sm:p-6 rounded-2xl bg-red-50/90 dark:bg-red-950/35 border-2 border-red-300 dark:border-red-800/80 space-y-4 shadow-sm">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span id="instant-verdict-heading" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-red-600 text-white font-black text-xs sm:text-sm tracking-wider uppercase shadow-sm">
            ${escapeHtml(verdictBadgeText)}
          </span>
          <div class="flex items-center gap-2 text-[11px] font-extrabold text-red-800 dark:text-red-300">
            <span>Risk Score: ${escapeHtml(scam.score)}/100</span>
            <span>•</span>
            <span>${escapeHtml(scam.country)} Alert</span>
          </div>
        </div>

        <p class="text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100 leading-relaxed">
          <strong>Instant Verdict &amp; Answer:</strong> ${escapeHtml(instantAnswerText)}
        </p>

        <div class="pt-3 border-t border-red-200/80 dark:border-red-900/50">
          <b class="text-xs uppercase tracking-wider text-red-900 dark:text-red-300 block mb-2.5">⚡ What to Do Right Now (3-Step Checklist):</b>
          <div class="grid sm:grid-cols-3 gap-2.5 text-xs font-medium text-slate-800 dark:text-slate-200">
            <div class="bg-white/85 dark:bg-black/30 p-3 rounded-xl border border-red-200/60 dark:border-red-900/30 flex items-start gap-2.5">
              <span class="w-5 h-5 rounded-full bg-red-600 text-white font-black text-[11px] flex items-center justify-center shrink-0">1</span>
              <span>${escapeHtml(verdictSteps[0])}</span>
            </div>
            <div class="bg-white/85 dark:bg-black/30 p-3 rounded-xl border border-red-200/60 dark:border-red-900/30 flex items-start gap-2.5">
              <span class="w-5 h-5 rounded-full bg-red-600 text-white font-black text-[11px] flex items-center justify-center shrink-0">2</span>
              <span>${escapeHtml(verdictSteps[1])}</span>
            </div>
            <div class="bg-white/85 dark:bg-black/30 p-3 rounded-xl border border-red-200/60 dark:border-red-900/30 flex items-start gap-2.5">
              <span class="w-5 h-5 rounded-full bg-red-600 text-white font-black text-[11px] flex items-center justify-center shrink-0">3</span>
              <span>${escapeHtml(verdictSteps[2])}</span>
            </div>
          </div>
        </div>

        <div class="pt-2 flex flex-wrap items-center gap-2 text-[11px] font-bold text-slate-600 dark:text-slate-300">
          <span class="uppercase tracking-wider">Official Fraud Reporting Portals:</span>
          <a href="https://reportfraud.ftc.gov" target="_blank" rel="noopener noreferrer" class="text-vgreen hover:underline">🇺🇸 ReportFraud.ftc.gov ↗</a>
          <span>•</span>
          <a href="https://www.scamwatch.gov.au" target="_blank" rel="noopener noreferrer" class="text-vgreen hover:underline">🇦🇺 Scamwatch.gov.au ↗</a>
          <span>•</span>
          <a href="https://cybercrime.gov.in" target="_blank" rel="noopener noreferrer" class="text-vgreen hover:underline">🇮🇳 CyberCrime.gov.in ↗</a>
        </div>
      </section>

      <!-- 1. How the Scam Works -->
      <section aria-labelledby="how-it-works-heading" class="p-5 sm:p-6 rounded-2xl bg-slate-50 dark:bg-black/25 border border-slate-200 dark:border-white/10">
        <h2 id="how-it-works-heading" class="text-base sm:text-lg font-extrabold text-navy dark:text-emerald-300 flex items-center gap-2 mb-3">
          <span>💡</span> <span>How ${escapeHtml(scam.name)} Works</span>
        </h2>
        <div class="text-sm text-slate-700 dark:text-slate-200 leading-relaxed whitespace-pre-line">${escapeHtml(howItWorks)}</div>
      </section>

      <!-- 2. Real-World Example -->
      <section aria-labelledby="example-heading" class="p-5 sm:p-6 rounded-2xl bg-[#0A1931] text-white border border-white/10 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h2 id="example-heading" class="text-base sm:text-lg font-extrabold text-emerald-300 flex items-center gap-2">
            <span>💬</span> <span>Real-World Example (Sample Scam Message / Lure)</span>
          </h2>
          <button type="button" id="copySampleBtn" onclick="copySampleText()" class="bg-white/10 hover:bg-white/20 text-white text-xs font-bold px-3.5 py-1.5 rounded-lg transition">📋 Copy Sample</button>
        </div>
        <blockquote id="sampleTextBlock" class="font-mono text-xs sm:text-sm italic text-emerald-100 leading-relaxed bg-black/35 p-4 rounded-xl border border-white/10">“${escapeHtml(scam.sampleMsg)}”</blockquote>
        <div class="flex flex-wrap items-center gap-2.5 pt-1">
          <a href="${checkUrl}" class="inline-flex items-center gap-1.5 bg-vgreen hover:bg-vgreenDark text-white font-extrabold text-xs px-4 py-2.5 rounded-full transition shadow">⚡ Test Similar Message in Free Scanner</a>
          <a href="${waShareUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 bg-[#25D366] hover:bg-[#1EBE5D] text-white font-extrabold text-xs px-4 py-2.5 rounded-full transition shadow">Share Alert on WhatsApp 📲</a>
        </div>
      </section>

      <!-- 3. Red Flags Checklist -->
      <section aria-labelledby="red-flags-heading" class="p-5 sm:p-6 rounded-2xl bg-amber-50/80 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/40">
        <h2 id="red-flags-heading" class="text-base sm:text-lg font-extrabold text-amber-900 dark:text-amber-300 flex items-center gap-2 mb-3">
          <span>⚠️</span> <span>Red Flags Checklist (${redFlags.length} Warning Signs)</span>
        </h2>
        <ul class="space-y-2.5 text-sm text-slate-800 dark:text-slate-200 font-medium">
          ${redFlags.map(flag => `
            <li class="flex items-start gap-2.5">
              <span class="text-amber-600 dark:text-amber-400 shrink-0 font-bold">⚠️</span>
              <span>${escapeHtml(flag)}</span>
            </li>
          `).join('')}
        </ul>
      </section>

      <!-- 4. What to Do If Targeted -->
      <section aria-labelledby="what-to-do-heading" class="p-5 sm:p-6 rounded-2xl bg-emerald-50/80 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/40">
        <h2 id="what-to-do-heading" class="text-base sm:text-lg font-extrabold text-emerald-900 dark:text-emerald-300 flex items-center gap-2 mb-3">
          <span>🛡️</span> <span>What to Do If You Are Targeted</span>
        </h2>
        <ol class="space-y-2.5 text-sm text-slate-800 dark:text-slate-200 font-medium list-decimal list-inside">
          ${actions.map(step => `<li class="leading-relaxed">${escapeHtml(step)}</li>`).join('')}
        </ol>
      </section>

      <!-- 5. Official Reporting Helplines -->
      <section aria-labelledby="helplines-heading" class="p-5 sm:p-6 rounded-2xl bg-slate-50 dark:bg-black/25 border border-slate-200 dark:border-white/10">
        <h2 id="helplines-heading" class="text-base sm:text-lg font-extrabold text-navy dark:text-white flex items-center gap-2 mb-3">
          <span>🏛️</span> <span>Official Cybercrime Reporting Helplines</span>
        </h2>
        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
          ${COUNTRIES.filter(x => x.slug !== 'global').map(h => `
            <div class="p-3 rounded-xl bg-white dark:bg-black/30 border border-slate-200 dark:border-white/10">
              <b class="text-navy dark:text-emerald-300 block mb-1">${h.flag} ${escapeHtml(h.name)} (${escapeHtml(h.agency)})</b>
              <p class="text-slate-600 dark:text-slate-300 leading-relaxed">${escapeHtml(h.helpline)}</p>
            </div>
          `).join('')}
        </div>
      </section>

      <!-- 6. Related Scams in This Category & Country (6 Crawlable Sibling Links) -->
      <section aria-labelledby="related-scams-heading" class="pt-4 border-t border-slate-100 dark:border-white/10 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h2 id="related-scams-heading" class="text-base sm:text-xl font-extrabold text-navy dark:text-white flex items-center gap-2">
            <span>🔗</span> <span>Related Scams in This Category &amp; Country</span>
          </h2>
          <div class="flex items-center gap-3 text-xs font-bold">
            <a href="/category/${escapeAttr(catSlug)}" class="text-vgreen hover:underline">All ${escapeHtml(catName)} →</a>
            <a href="/country/${countrySlug}" class="text-vgreen hover:underline">All ${escapeHtml(scam.country)} Scams →</a>
          </div>
        </div>
        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          ${relatedScams.map(rel => `
            <a href="/scam/${escapeAttr(rel.slug)}" class="p-4 rounded-2xl bg-slate-50 dark:bg-black/25 border border-slate-200 dark:border-white/10 hover:border-vgreen transition flex flex-col justify-between gap-2">
              <div>
                <div class="flex items-center justify-between gap-2 text-[10px] font-extrabold mb-1.5">
                  <span class="text-slate-500 dark:text-slate-400">${escapeHtml(rel.country)} • ${escapeHtml(rel.year)}</span>
                  <span class="text-red-600 dark:text-red-400">${escapeHtml(rel.score)}/100</span>
                </div>
                <div class="font-extrabold text-xs sm:text-sm text-navy dark:text-white leading-snug">${escapeHtml(rel.icon || '⚠️')} ${escapeHtml(rel.name)}</div>
              </div>
              <span class="text-[11px] font-bold text-vgreen">Inspect Red Flags →</span>
            </a>
          `).join('')}
        </div>
      </section>

      <!-- 7. Quick Tool Links -->
      <section class="pt-4 border-t border-slate-100 dark:border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs">
        <a href="/scam-database" class="bg-navy hover:bg-slate-800 text-white font-extrabold px-5 py-2.5 rounded-full transition">← Back to All 303+ Scams</a>
        <div class="flex flex-wrap gap-2">
          <a href="/link-checker" class="px-3 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 font-bold border border-emerald-200 dark:border-emerald-800 hover:bg-vgreen hover:text-white transition">🔗 Link Checker</a>
          <a href="/number-lookup" class="px-3 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 font-bold border border-emerald-200 dark:border-emerald-800 hover:bg-vgreen hover:text-white transition">📞 Number Lookup</a>
          <a href="/email-checker" class="px-3 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 font-bold border border-emerald-200 dark:border-emerald-800 hover:bg-vgreen hover:text-white transition">📧 Email Checker</a>
          <a href="/free-tools" class="px-3 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 font-bold border border-emerald-200 dark:border-emerald-800 hover:bg-vgreen hover:text-white transition">🛠️ All Free Tools</a>
        </div>
      </section>
    </article>
  `;

  const extraScripts = `
    function copySampleText() {
      const el = document.getElementById('sampleTextBlock');
      const btn = document.getElementById('copySampleBtn');
      if (!el || !navigator.clipboard) return;
      navigator.clipboard.writeText(el.textContent.replace(/^[“"]|[”"]$/g, '')).then(() => {
        if (btn) {
          btn.textContent = 'Copied ✓';
          setTimeout(() => { btn.textContent = '📋 Copy Sample'; }, 2000);
        }
      });
    }
  `;

  const html = renderStaticShell({
    title,
    desc,
    canonicalUrl,
    ogType: 'article',
    jsonLdGraph,
    mainContentHtml,
    extraScripts
  });

  fs.writeFileSync(path.join(scamDir, `${scam.slug}.html`), html, 'utf-8');
}

// ---------------------------------------------------------------------------
// 5. Helper: Shared Interactive Client-Side Analyzer Script + Readable Route Labels
// ---------------------------------------------------------------------------
function buildInteractiveAnalyzerScript(modeValue, sampleText) {
  return `
    const ANALYZER_MODE = ${JSON.stringify(modeValue || 'general')};
    const SAMPLE_INPUT_VAL = ${JSON.stringify(sampleText || '')};

    function escapeClientHtml(s) {
      return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    function loadSampleInput() {
      const el = document.getElementById('intelInput');
      if (el && SAMPLE_INPUT_VAL) {
        el.value = SAMPLE_INPUT_VAL;
        runLocalIntelCheck();
      }
    }

    function runLocalIntelCheck() {
      const el = document.getElementById('intelInput');
      const out = document.getElementById('intelOutput');
      if (!el || !out) return;
      const val = el.value.trim();
      if (!val) {
        out.classList.remove('hidden');
        out.innerHTML = '<div class="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-xs sm:text-sm font-bold text-amber-900 dark:text-amber-200">Please enter a URL, domain, email sender, SMS text, or app name first.</div>';
        return;
      }
      if (typeof window.analyzeScamInput !== 'function') return;
      const res = window.analyzeScamInput(val, ANALYZER_MODE);
      let boxClasses = 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-100';
      let badgeClasses = 'bg-vgreen text-white';
      let badgeLabel = '✅ ' + res.verdict + ' (Score ' + res.score + '/100)';
      if (res.score >= 70) {
        boxClasses = 'bg-red-50 dark:bg-red-950/35 border-red-200 dark:border-red-800 text-red-950 dark:text-red-100';
        badgeClasses = 'bg-red-600 text-white';
        badgeLabel = '🚨 ' + res.verdict + ' (Risk ' + res.score + '/100)';
      } else if (res.score >= 40) {
        boxClasses = 'bg-amber-50 dark:bg-amber-950/35 border-amber-200 dark:border-amber-800 text-amber-950 dark:text-amber-100';
        badgeClasses = 'bg-amber-600 text-white';
        badgeLabel = '⚠️ ' + res.verdict + ' (Caution ' + res.score + '/100)';
      }

      const flagsHtml = res.flags && res.flags.length
        ? '<ul class="space-y-2 mt-3">' + res.flags.map(f => '<li class="text-xs sm:text-sm bg-white/80 dark:bg-black/30 p-3 rounded-xl border border-black/5 dark:border-white/10"><b class="block">' + escapeClientHtml(f.title) + '</b><span class="opacity-85">' + escapeClientHtml(f.desc) + '</span></li>').join('') + '</ul>'
        : '<p class="text-xs sm:text-sm mt-2 opacity-85">No automated phishing or malware patterns flagged. Always verify sensitive financial actions via your official bookmarked homepage.</p>';

      const guideCta = res.guideSlug
        ? '<div class="mt-3 pt-3 border-t border-black/10 dark:border-white/10"><a href="/check/' + encodeURIComponent(res.guideSlug) + '" class="inline-flex items-center gap-1.5 text-xs font-extrabold underline hover:text-vgreen">Read Complete Domain Verification Guide →</a></div>'
        : '';

      out.classList.remove('hidden');
      out.innerHTML = '<div class="p-5 rounded-2xl border ' + boxClasses + ' space-y-2">'
        + '<div class="flex flex-wrap items-center justify-between gap-2">'
        + '<span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-extrabold ' + badgeClasses + '">' + escapeClientHtml(badgeLabel) + '</span>'
        + '<span class="text-[11px] font-bold opacity-75">100% Client-Side Check • Zero Data Stored</span>'
        + '</div>'
        + '<p class="text-sm font-semibold leading-relaxed pt-1">' + escapeClientHtml(res.summary) + '</p>'
        + flagsHtml
        + guideCta
        + '</div>';
    }
  `;
}

const ROUTE_LABEL_MAP = {
  '/scam-alerts': '🚨 Global Scam Alerts & Tracking Portals',
  '/report-scam': '📢 Report a Scam & Official Cybercrime Portals',
  '/tools/website-legitimacy-checker': '🌐 Free Website Legitimacy Checker',
  '/tools/phishing-email-sms-checker': '📧 Free Phishing Email & SMS Detector',
  '/tools/app-legitimacy-checker': '📱 Free App Legitimacy Checker',
  '/tools/crypto-investment-scam-checker': '🪙 Crypto & Task-Scam Website Checker',
  '/category/job-employment': '💼 All Job & Employment Scams',
  '/category/investment-crypto': '🪙 All Investment & Crypto Scams',
  '/category/phishing-message': '🎣 All Phishing & Smishing Scams',
  '/category/banking-financial': '🏦 All Banking & Financial Scams',
  '/scam/whatsapp-redelivery-scam-australia': '🇦🇺 Australia WhatsApp Parcel Redelivery Scam',
  '/scam/whatsapp-sim-swap-scam-australia': '🇦🇺 Australia WhatsApp SIM Swap Verification Scam',
  '/scam/whatsapp-instant-loan-scam-australia': '🇦🇺 Australia WhatsApp Fast Loan Scam'
};
for (const g of INTEL_DATA.DOMAIN_CHECK_GUIDES) {
  ROUTE_LABEL_MAP[`/check/${g.slug}`] = `🔍 Check: ${g.entityName}`;
}

function getReadableRouteLabel(href) {
  if (ROUTE_LABEL_MAP[href]) return ROUTE_LABEL_MAP[href];
  return href.replace(/^\//, '').replace(/[-/]/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
}

// ---------------------------------------------------------------------------
// 6. Pre-render 4 Core Tool Pages (dist/tools/<slug>.html)
// ---------------------------------------------------------------------------
const toolsDir = path.join(distDir, 'tools');
fs.mkdirSync(toolsDir, { recursive: true });

for (const tool of INTEL_DATA.TOOLS_HUB_PAGES) {
  const canonicalUrl = `${BASE_URL}/tools/${tool.slug}`;
  const jsonLdGraph = [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Free Tools', item: `${BASE_URL}/free-tools` },
        { '@type': 'ListItem', position: 3, name: tool.h1, item: canonicalUrl }
      ]
    },
    {
      '@type': 'SoftwareApplication',
      name: tool.h1,
      applicationCategory: 'SecurityApplication',
      operatingSystem: 'All',
      url: canonicalUrl,
      description: tool.metaDesc,
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD'
      },
      publisher: {
        '@type': 'Organization',
        name: 'IsThisScamOrReal.com',
        url: `${BASE_URL}/`
      }
    },
    {
      '@type': 'FAQPage',
      mainEntity: tool.faqs.map(f => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a }
      }))
    }
  ];

  const mainContentHtml = `
    <article class="bg-white dark:bg-[#0E1E38] rounded-[24px] p-6 sm:p-10 card3d border border-slate-100 dark:border-white/10 space-y-8">
      <nav aria-label="Breadcrumb" class="text-xs font-bold text-slate-400 flex flex-wrap items-center gap-1.5">
        <a href="/" class="hover:text-vgreen">Home</a>
        <span>›</span>
        <a href="/free-tools" class="hover:text-vgreen">Free Verification Tools</a>
        <span>›</span>
        <span class="text-navy dark:text-emerald-400">${escapeHtml(tool.h1)}</span>
      </nav>

      <header class="border-b border-slate-100 dark:border-white/10 pb-6 space-y-3">
        <span class="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-widest text-vgreen uppercase bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1 rounded-full border border-emerald-200 dark:border-emerald-800">${escapeHtml(tool.badge)}</span>
        <h1 class="text-2xl sm:text-4xl font-extrabold text-navy dark:text-white leading-tight">${escapeHtml(tool.h1)}</h1>
        <p class="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">${escapeHtml(tool.metaDesc)}</p>
      </header>

      <!-- Above-the-Fold Verdict & Safety Checklist Summary Box -->
      <section aria-labelledby="tool-checklist-heading" class="p-5 sm:p-6 rounded-2xl bg-emerald-50/80 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/40 space-y-3">
        <h2 id="tool-checklist-heading" class="text-base sm:text-lg font-extrabold text-emerald-900 dark:text-emerald-300 flex items-center gap-2">
          <span>✅</span> <span>Safety &amp; Verification Checklist Summary</span>
        </h2>
        <ul class="grid sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-slate-800 dark:text-slate-200 font-medium">
          ${tool.verdictSummary.map(item => `
            <li class="flex items-start gap-2 bg-white/80 dark:bg-black/25 p-3 rounded-xl border border-emerald-200/70 dark:border-emerald-900/30">
              <span class="text-vgreen font-extrabold shrink-0">✓</span>
              <span>${escapeHtml(item)}</span>
            </li>
          `).join('')}
        </ul>
      </section>

      <!-- Interactive 100% Client-Side Analyzer Box -->
      <section aria-labelledby="tool-analyzer-heading" class="p-5 sm:p-7 rounded-2xl bg-[#0A1931] text-white border border-white/10 space-y-4 shadow-lg">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h2 id="tool-analyzer-heading" class="text-base sm:text-xl font-extrabold text-emerald-300">⚡ Interactive Instant Checker (Zero Data Sent to Servers)</h2>
          <span class="text-[11px] font-bold px-2.5 py-1 rounded-full bg-white/10 text-emerald-200">Runs 100% in Your Browser</span>
        </div>
        <label for="intelInput" class="block text-xs sm:text-sm font-bold text-white/90">${escapeHtml(tool.inputLabel)}</label>
        <textarea id="intelInput" rows="3" placeholder="${escapeAttr(tool.inputPlaceholder)}" class="w-full rounded-xl p-3.5 text-sm text-navy bg-white focus:outline-none focus:ring-2 focus:ring-vgreen"></textarea>
        <div class="flex flex-wrap items-center gap-3">
          <button type="button" onclick="runLocalIntelCheck()" class="bg-vgreen hover:bg-vgreenDark text-white font-extrabold text-xs sm:text-sm px-6 py-3 rounded-full transition shadow">⚡ Run Instant Check</button>
          <button type="button" onclick="loadSampleInput()" class="bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-full transition">🧪 Load Sample Scam Test</button>
        </div>
        <div id="intelOutput" class="hidden pt-1"></div>
      </section>

      <!-- Educational Guidance -->
      <section class="grid md:grid-cols-2 gap-5">
        ${tool.educationalSections.map(sec => `
          <div class="p-5 sm:p-6 rounded-2xl bg-slate-50 dark:bg-black/25 border border-slate-200 dark:border-white/10 space-y-2.5">
            <h2 class="text-base sm:text-lg font-extrabold text-navy dark:text-white">${escapeHtml(sec.heading)}</h2>
            <p class="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">${escapeHtml(sec.body)}</p>
          </div>
        `).join('')}
      </section>

      <!-- 4 Visible FAQs matching FAQPage Schema -->
      <section aria-labelledby="faq-heading" class="space-y-4">
        <h2 id="faq-heading" class="text-lg sm:text-xl font-extrabold text-navy dark:text-white">❓ Frequently Asked Questions</h2>
        <div class="space-y-3">
          ${tool.faqs.map(f => `
            <details class="group p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-black/25 border border-slate-200 dark:border-white/10" open>
              <summary class="font-extrabold text-sm sm:text-base text-navy dark:text-white cursor-pointer list-none flex items-center justify-between gap-2">
                <span>${escapeHtml(f.q)}</span>
                <span class="text-vgreen font-black text-lg">+</span>
              </summary>
              <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-2.5 leading-relaxed">${escapeHtml(f.a)}</p>
            </details>
          `).join('')}
        </div>
      </section>

      <!-- 6 Internal Links to Related Checks & Tools -->
      <section aria-labelledby="related-tools-heading" class="pt-5 border-t border-slate-100 dark:border-white/10 space-y-3">
        <h2 id="related-tools-heading" class="text-sm font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">Related Domain Checks &amp; Safety Tools</h2>
        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs sm:text-sm">
          ${tool.relatedLinks.map(link => `
            <a href="${escapeAttr(link.href)}" class="p-3.5 rounded-xl bg-slate-50 dark:bg-black/25 border border-slate-200 dark:border-white/10 hover:border-vgreen font-bold text-navy dark:text-white transition flex items-center justify-between">
              <span>${escapeHtml(link.label)}</span>
              <span class="text-vgreen">→</span>
            </a>
          `).join('')}
        </div>
      </section>
    </article>
  `;

  const html = renderStaticShell({
    title: tool.title,
    desc: tool.metaDesc,
    canonicalUrl,
    jsonLdGraph,
    mainContentHtml,
    extraScripts: buildInteractiveAnalyzerScript(tool.mode, tool.sampleTest)
  });

  fs.writeFileSync(path.join(toolsDir, `${tool.slug}.html`), html, 'utf-8');
}

// ---------------------------------------------------------------------------
// 7. Pre-render 20 High-Search Sender & Domain Legitimacy Guides (dist/check/<slug>.html)
// ---------------------------------------------------------------------------
const checkDir = path.join(distDir, 'check');
fs.mkdirSync(checkDir, { recursive: true });

for (const guide of INTEL_DATA.DOMAIN_CHECK_GUIDES) {
  const canonicalUrl = `${BASE_URL}/check/${guide.slug}`;
  const isOfficial = guide.verdictClass === 'emerald';
  const isCaution = guide.verdictClass === 'amber';

  const summaryBg = isOfficial
    ? 'bg-emerald-50/90 dark:bg-emerald-950/25 border-emerald-200 dark:border-emerald-900/40'
    : isCaution
      ? 'bg-amber-50/90 dark:bg-amber-950/25 border-amber-200 dark:border-amber-900/40'
      : 'bg-red-50/90 dark:bg-red-950/25 border-red-200 dark:border-red-900/40';

  const badgeBg = isOfficial
    ? 'bg-vgreen text-white'
    : isCaution
      ? 'bg-amber-600 text-white'
      : 'bg-red-600 text-white';

  const jsonLdGraph = [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Website & Domain Checker', item: `${BASE_URL}/tools/website-legitimacy-checker` },
        { '@type': 'ListItem', position: 3, name: guide.entityName, item: canonicalUrl }
      ]
    },
    {
      '@type': 'Article',
      headline: guide.h1,
      description: guide.metaDesc,
      image: OG_IMAGE,
      author: { '@type': 'Organization', name: 'IsThisScamOrReal Security Research Desk', url: `${BASE_URL}/about` },
      publisher: { '@type': 'Organization', name: 'IsThisScamOrReal.com', url: `${BASE_URL}/`, logo: { '@type': 'ImageObject', url: OG_IMAGE } },
      datePublished: '2026-02-01',
      dateModified: LAST_MOD,
      mainEntityOfPage: { '@type': 'WebPage', '@id': canonicalUrl }
    },
    {
      '@type': 'SoftwareApplication',
      name: `${guide.entityName} Instant Verification Tool`,
      applicationCategory: 'SecurityApplication',
      operatingSystem: 'All',
      url: canonicalUrl,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }
    },
    {
      '@type': 'FAQPage',
      mainEntity: guide.faqs.map(f => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a }
      }))
    }
  ];

  const mainContentHtml = `
    <article class="bg-white dark:bg-[#0E1E38] rounded-[24px] p-6 sm:p-10 card3d border border-slate-100 dark:border-white/10 space-y-8">
      <nav aria-label="Breadcrumb" class="text-xs font-bold text-slate-400 flex flex-wrap items-center gap-1.5">
        <a href="/" class="hover:text-vgreen">Home</a>
        <span>›</span>
        <a href="/tools/website-legitimacy-checker" class="hover:text-vgreen">Legitimacy Checker</a>
        <span>›</span>
        <span class="text-navy dark:text-emerald-400">${escapeHtml(guide.entityName)}</span>
      </nav>

      <header class="border-b border-slate-100 dark:border-white/10 pb-6 space-y-3">
        <div class="flex flex-wrap items-center gap-2 text-[11px] font-extrabold">
          <span class="px-3 py-1 rounded-full ${badgeBg}">${escapeHtml(guide.verdictBadge)}</span>
          <span class="px-3 py-1 rounded-full bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-200">Verified Official Domain(s): ${escapeHtml(guide.officialDomains.join(', '))}</span>
        </div>
        <h1 class="text-2xl sm:text-4xl font-extrabold text-navy dark:text-white leading-tight">${escapeHtml(guide.h1)}</h1>
        <p class="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">${escapeHtml(guide.metaDesc)}</p>
      </header>

      <!-- Above-the-Fold Instant Verdict Box -->
      <section aria-labelledby="verdict-summary-heading" class="p-5 sm:p-6 rounded-2xl border-2 ${summaryBg} space-y-4 shadow-sm">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span id="verdict-summary-heading" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full ${badgeBg} font-black text-xs sm:text-sm tracking-wider uppercase shadow-sm">
            ${escapeHtml(guide.verdictBadge)}
          </span>
          <div class="flex items-center gap-2 text-[11px] font-bold text-slate-500 dark:text-slate-300">
            <span>Verified 2026 Audit</span>
            <span>•</span>
            <span>Updated: ${LAST_MOD}</span>
          </div>
        </div>

        <div class="space-y-1.5">
          <p class="text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100 leading-relaxed">
            <strong>Instant 2-Line Verdict:</strong> ${escapeHtml(guide.verdictSummary)}
          </p>
        </div>

        <!-- 3-Step "What to do right now" Checklist -->
        <div class="pt-3 border-t border-black/10 dark:border-white/10">
          <b class="text-xs uppercase tracking-wider text-navy dark:text-white block mb-2.5">⚡ What to Do Right Now (3-Step Checklist):</b>
          <div class="grid sm:grid-cols-3 gap-2.5 text-xs font-medium text-slate-800 dark:text-slate-200">
            <div class="bg-white/85 dark:bg-black/30 p-3 rounded-xl border border-black/5 dark:border-white/10 flex items-start gap-2.5">
              <span class="w-5 h-5 rounded-full bg-vgreen text-white font-black text-[11px] flex items-center justify-center shrink-0">1</span>
              <span>${escapeHtml(guide.whatToDo[0] || 'Never click unsolicited links; verify via official website.')}</span>
            </div>
            <div class="bg-white/85 dark:bg-black/30 p-3 rounded-xl border border-black/5 dark:border-white/10 flex items-start gap-2.5">
              <span class="w-5 h-5 rounded-full bg-vgreen text-white font-black text-[11px] flex items-center justify-center shrink-0">2</span>
              <span>${escapeHtml(guide.whatToDo[1] || 'Confirm sender email domain matches the exact official root URL.')}</span>
            </div>
            <div class="bg-white/85 dark:bg-black/30 p-3 rounded-xl border border-black/5 dark:border-white/10 flex items-start gap-2.5">
              <span class="w-5 h-5 rounded-full bg-vgreen text-white font-black text-[11px] flex items-center justify-center shrink-0">3</span>
              <span>${escapeHtml(guide.whatToDo[2] || 'Report suspicious impersonators to your official national cyber authority.')}</span>
            </div>
          </div>
        </div>

        <div class="pt-2 flex flex-wrap items-center gap-2 text-[11px] font-bold text-slate-600 dark:text-slate-300">
          <span class="uppercase tracking-wider">Official Fraud Portals:</span>
          <a href="https://reportfraud.ftc.gov" target="_blank" rel="noopener noreferrer" class="text-vgreen hover:underline">🇺🇸 ReportFraud.ftc.gov ↗</a>
          <span>•</span>
          <a href="https://www.scamwatch.gov.au" target="_blank" rel="noopener noreferrer" class="text-vgreen hover:underline">🇦🇺 Scamwatch.gov.au ↗</a>
          <span>•</span>
          <a href="https://cybercrime.gov.in" target="_blank" rel="noopener noreferrer" class="text-vgreen hover:underline">🇮🇳 CyberCrime.gov.in ↗</a>
        </div>
      </section>

      <!-- Key Checklist Points -->
      <section aria-labelledby="checklist-points-heading" class="p-5 sm:p-6 rounded-2xl bg-slate-50 dark:bg-black/25 border border-slate-200 dark:border-white/10 space-y-3">
        <h2 id="checklist-points-heading" class="text-base sm:text-lg font-extrabold text-navy dark:text-white flex items-center gap-2">
          <span>🔍</span> <span>Detailed Verification Checklist</span>
        </h2>
        <ul class="grid sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-slate-800 dark:text-slate-200">
          ${guide.checklist.map(item => `
            <li class="flex items-start gap-2 bg-white/80 dark:bg-black/25 p-3 rounded-xl border border-black/5 dark:border-white/10">
              <span class="text-vgreen font-extrabold shrink-0">✓</span>
              <span>${escapeHtml(item)}</span>
            </li>
          `).join('')}
        </ul>
      </section>

      <!-- Embedded Live Verifier for This Sender / URL -->
      <section aria-labelledby="live-verifier-heading" class="p-5 sm:p-6 rounded-2xl bg-[#0A1931] text-white border border-white/10 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h2 id="live-verifier-heading" class="text-base sm:text-lg font-extrabold text-emerald-300">⚡ Test Your Exact Link, Email Sender, or SMS Message</h2>
          <span class="text-[11px] font-bold px-2.5 py-1 rounded-full bg-white/10 text-emerald-200">Client-Side Analyzer</span>
        </div>
        <textarea id="intelInput" rows="3" class="w-full rounded-xl p-3.5 text-sm text-navy bg-white focus:outline-none focus:ring-2 focus:ring-vgreen">${escapeHtml(guide.sampleToTest)}</textarea>
        <div class="flex flex-wrap items-center gap-3">
          <button type="button" onclick="runLocalIntelCheck()" class="bg-vgreen hover:bg-vgreenDark text-white font-extrabold text-xs sm:text-sm px-6 py-2.5 rounded-full transition shadow">⚡ Analyze Domain / Message Now</button>
          <button type="button" onclick="document.getElementById('intelInput').value=''; document.getElementById('intelOutput').classList.add('hidden');" class="bg-white/10 hover:bg-white/20 text-white font-bold text-xs px-4 py-2.5 rounded-full transition">Clear &amp; Paste Yours</button>
        </div>
        <div id="intelOutput" class="hidden"></div>
      </section>

      <!-- How to Verify vs Red Flags -->
      <div class="grid md:grid-cols-2 gap-5">
        <section class="p-5 sm:p-6 rounded-2xl bg-slate-50 dark:bg-black/25 border border-slate-200 dark:border-white/10 space-y-2.5">
          <h2 class="text-base sm:text-lg font-extrabold text-navy dark:text-white">🔎 How to Verify Genuine vs. Spoofed Messages</h2>
          <p class="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">${escapeHtml(guide.howToVerify)}</p>
        </section>
        <section class="p-5 sm:p-6 rounded-2xl bg-amber-50/75 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/40 space-y-2.5">
          <h2 class="text-base sm:text-lg font-extrabold text-amber-900 dark:text-amber-300">⚠️ Common Impersonation Red Flags</h2>
          <ul class="space-y-2 text-xs sm:text-sm text-slate-800 dark:text-slate-200">
            ${guide.redFlags.map(r => `<li class="flex items-start gap-2"><span class="text-amber-600 shrink-0 font-bold">⚠️</span><span>${escapeHtml(r)}</span></li>`).join('')}
          </ul>
        </section>
      </div>

      <!-- What to Do Safely -->
      <section class="p-5 sm:p-6 rounded-2xl bg-emerald-50/75 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/40 space-y-3">
        <h2 class="text-base sm:text-lg font-extrabold text-emerald-900 dark:text-emerald-300">🛡️ Safe Action Steps If You Received This Notice</h2>
        <ol class="space-y-2 text-sm text-slate-800 dark:text-slate-200 list-decimal list-inside">
          ${guide.whatToDo.map(step => `<li class="leading-relaxed">${escapeHtml(step)}</li>`).join('')}
        </ol>
      </section>

      <!-- 4 Visible FAQs -->
      <section aria-labelledby="guide-faq-heading" class="space-y-4">
        <h2 id="guide-faq-heading" class="text-lg sm:text-xl font-extrabold text-navy dark:text-white">❓ Frequently Asked Questions About ${escapeHtml(guide.entityName)}</h2>
        <div class="space-y-3">
          ${guide.faqs.map(f => `
            <details class="group p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-black/25 border border-slate-200 dark:border-white/10" open>
              <summary class="font-extrabold text-sm sm:text-base text-navy dark:text-white cursor-pointer list-none flex items-center justify-between gap-2">
                <span>${escapeHtml(f.q)}</span>
                <span class="text-vgreen font-black text-lg">+</span>
              </summary>
              <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-2.5 leading-relaxed">${escapeHtml(f.a)}</p>
            </details>
          `).join('')}
        </div>
      </section>

      <!-- 6 Internal Links to Related Checks & Tools -->
      <section aria-labelledby="guide-related-heading" class="pt-5 border-t border-slate-100 dark:border-white/10 space-y-3">
        <h2 id="guide-related-heading" class="text-sm font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">Related Domain Verifications &amp; Free Scam Tools</h2>
        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs sm:text-sm">
          ${guide.relatedSlugs.map(relHref => `
            <a href="${escapeAttr(relHref)}" class="p-3.5 rounded-xl bg-slate-50 dark:bg-black/25 border border-slate-200 dark:border-white/10 hover:border-vgreen font-bold text-navy dark:text-white transition flex items-center justify-between">
              <span>${escapeHtml(getReadableRouteLabel(relHref))}</span>
              <span class="text-vgreen">→</span>
            </a>
          `).join('')}
        </div>
      </section>
    </article>
  `;

  const html = renderStaticShell({
    title: guide.title,
    desc: guide.metaDesc,
    canonicalUrl,
    ogType: 'article',
    jsonLdGraph,
    mainContentHtml,
    extraScripts: buildInteractiveAnalyzerScript('link', guide.sampleToTest)
  });

  fs.writeFileSync(path.join(checkDir, `${guide.slug}.html`), html, 'utf-8');
}

// ---------------------------------------------------------------------------
// 8. Pre-render /scam-alerts.html (Global Scam Alerts & Country Trend Portals)
// ---------------------------------------------------------------------------
{
  const canonicalUrl = `${BASE_URL}/scam-alerts`;
  const title = 'How to Check If Scams Are Rising in Your Country (2026 Global Alerts Directory) | IsThisScamOrReal.com';
  const desc = 'Check official government fraud trackers, trending cybercrime alerts, and real-time scam statistics across the US (FTC/IC3), India (1930/Chakshu), UK (Action Fraud), Canada (CAFC), Australia (Scamwatch), and EU.';

  const alertsFaqs = [
    {
      q: 'How can I check if scams are rising in my country right now?',
      a: 'Use official national consumer-protection radars: FTC Consumer Sentinel & FBI IC3 in the USA, ACCC Scamwatch in Australia, National Cybercrime Portal / Chakshu in India, Action Fraud & NCSC in the UK, and the Canadian Anti-Fraud Centre (CAFC) in Canada. You can also browse our localized Country Hubs for active SMS, call, and crypto lures.'
    },
    {
      q: 'What are the fastest-rising global scams in 2026?',
      a: 'Toll road smishing texts, prepaid Telegram/WhatsApp merchant task scams, Digital Arrest impersonation video calls, AI voice-cloning family emergency scams, and fake courier customs links lead global cybercrime complaint volumes.'
    },
    {
      q: 'How can I verify whether a trending scam alert link or email sender is real?',
      a: 'Never click links inside urgent alerts. Copy the sender domain or URL into our 100% client-side Website Legitimacy Checker to inspect root domains, lookalike typosquatting, and disposable TLDs safely.'
    },
    {
      q: 'Does reporting a scam actually help stop other victims?',
      a: 'Yes. National fraud agencies use reported phone numbers, UPI IDs, mule bank accounts, and phishing domains to issue rapid telecom blocks, freeze stolen funds during the Golden Hour, and publish public warnings.'
    }
  ];

  const jsonLdGraph = [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Global Scam Alerts Directory', item: canonicalUrl }
      ]
    },
    {
      '@type': 'SoftwareApplication',
      name: 'Global Scam Trend & Portal Finder',
      applicationCategory: 'SecurityApplication',
      operatingSystem: 'All',
      url: canonicalUrl,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }
    },
    {
      '@type': 'FAQPage',
      mainEntity: alertsFaqs.map(f => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a }
      }))
    }
  ];

  const latestTopScams = SCAMS_DB.filter(s => s.isLatest || String(s.year) === '2026').slice(0, 9);

  const mainContentHtml = `
    <article class="bg-white dark:bg-[#0E1E38] rounded-[24px] p-6 sm:p-10 card3d border border-slate-100 dark:border-white/10 space-y-8">
      <nav aria-label="Breadcrumb" class="text-xs font-bold text-slate-400 flex flex-wrap items-center gap-1.5">
        <a href="/" class="hover:text-vgreen">Home</a>
        <span>›</span>
        <span class="text-navy dark:text-emerald-400">Global Scam Alerts &amp; National Fraud Trackers</span>
      </nav>

      <header class="border-b border-slate-100 dark:border-white/10 pb-6 space-y-3">
        <span class="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-widest text-vgreen uppercase bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1 rounded-full border border-emerald-200 dark:border-emerald-800">🚨 OFFICIAL GLOBAL RADAR • UPDATED ${LAST_MOD}</span>
        <h1 class="text-2xl sm:text-4xl font-extrabold text-navy dark:text-white leading-tight">How to Check If Scams Are Rising in Your Country (2026 Global Alerts)</h1>
        <p class="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">${escapeHtml(desc)}</p>
      </header>

      <!-- Above-the-fold Verdict & Checklist Box -->
      <section class="p-5 sm:p-6 rounded-2xl bg-emerald-50/85 dark:bg-emerald-950/25 border border-emerald-200 dark:border-emerald-900/40 space-y-3">
        <h2 class="text-base sm:text-lg font-extrabold text-emerald-900 dark:text-emerald-300">✅ How to Track Local Fraud Waves &amp; Stay Ahead of Scammers</h2>
        <ul class="grid sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-slate-800 dark:text-slate-200 font-medium">
          <li class="bg-white/80 dark:bg-black/25 p-3 rounded-xl border border-emerald-200/70 dark:border-emerald-900/30">🏛️ Check official monthly/weekly alerts from your country’s official agency below (FTC, I4C, NCSC, CAFC, Scamwatch).</li>
          <li class="bg-white/80 dark:bg-black/25 p-3 rounded-xl border border-emerald-200/70 dark:border-emerald-900/30">🔍 Paste any suspicious URL, domain, or SMS into our Instant Verifier before clicking or replying.</li>
          <li class="bg-white/80 dark:bg-black/25 p-3 rounded-xl border border-emerald-200/70 dark:border-emerald-900/30">📲 Forward spam texts to 7726 (US/UK/CA/AU) or report headers on Chakshu (India) to cut scammer reach.</li>
          <li class="bg-white/80 dark:bg-black/25 p-3 rounded-xl border border-emerald-200/70 dark:border-emerald-900/30">⚡ Browse localized threat breakdowns across our 8 dedicated Country Hubs and 303+ World Scampedia guides.</li>
        </ul>
      </section>

      <!-- Interactive Quick Checker -->
      <section class="p-5 sm:p-6 rounded-2xl bg-[#0A1931] text-white border border-white/10 space-y-4">
        <h2 class="text-base sm:text-lg font-extrabold text-emerald-300">⚡ Instant Scam Link, SMS or Domain Checker</h2>
        <textarea id="intelInput" rows="2" placeholder="Paste any trending alert link, sender domain, or text message to verify risk..." class="w-full rounded-xl p-3 text-sm text-navy bg-white focus:outline-none focus:ring-2 focus:ring-vgreen"></textarea>
        <div class="flex flex-wrap gap-3">
          <button type="button" onclick="runLocalIntelCheck()" class="bg-vgreen hover:bg-vgreenDark text-white font-extrabold text-xs px-5 py-2.5 rounded-full transition">⚡ Check Risk Score</button>
          <button type="button" onclick="loadSampleInput()" class="bg-white/10 hover:bg-white/20 text-white font-bold text-xs px-5 py-2.5 rounded-full transition">🧪 Test Sample Toll Smishing</button>
        </div>
        <div id="intelOutput" class="hidden"></div>
      </section>

      <!-- Country-Wise Official Portals -->
      <section aria-labelledby="portals-heading" class="space-y-4">
        <h2 id="portals-heading" class="text-lg sm:text-xl font-extrabold text-navy dark:text-white">🌍 Official Country-Wise Scam Trend Trackers &amp; Reporting Portals</h2>
        <div class="grid md:grid-cols-2 gap-4">
          ${INTEL_DATA.GLOBAL_REPORTING_DIRECTORY.map(region => `
            <div class="p-5 rounded-2xl bg-slate-50 dark:bg-black/25 border border-slate-200 dark:border-white/10 space-y-3">
              <div class="flex items-center justify-between gap-2 border-b border-slate-200 dark:border-white/10 pb-2.5">
                <h3 class="font-extrabold text-base text-navy dark:text-white">${region.flag} ${escapeHtml(region.country)}</h3>
                <a href="/country/${escapeAttr(region.slug)}" class="text-xs font-extrabold text-vgreen hover:underline">Local Scam Alerts →</a>
              </div>
              <ul class="space-y-2.5 text-xs">
                ${region.portals.map(p => `
                  <li class="p-3 rounded-xl bg-white dark:bg-black/30 border border-slate-200 dark:border-white/10">
                    <a href="${escapeAttr(p.url)}" target="_blank" rel="noopener noreferrer" class="font-extrabold text-navy dark:text-emerald-300 hover:underline block">${escapeHtml(p.name)} ↗</a>
                    <p class="text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">${escapeHtml(p.detail)}</p>
                  </li>
                `).join('')}
              </ul>
            </div>
          `).join('')}
        </div>
      </section>

      <!-- Active 2026 Trending Scams -->
      <section class="space-y-4">
        <h2 class="text-lg sm:text-xl font-extrabold text-navy dark:text-white">🔥 Trending 2026 Scam Waves Documented in World Scampedia</h2>
        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          ${latestTopScams.map(s => `
            <a href="/scam/${escapeAttr(s.slug)}" class="p-4 rounded-2xl bg-slate-50 dark:bg-black/25 border border-slate-200 dark:border-white/10 hover:border-vgreen transition flex flex-col justify-between gap-2">
              <div>
                <div class="flex items-center justify-between text-[10px] font-extrabold mb-1.5">
                  <span class="text-slate-500">${escapeHtml(s.country)} • ${escapeHtml(s.year)}</span>
                  <span class="text-red-600">Risk ${escapeHtml(s.score)}/100</span>
                </div>
                <div class="font-extrabold text-xs sm:text-sm text-navy dark:text-white">${escapeHtml(s.icon || '⚠️')} ${escapeHtml(s.name)}</div>
              </div>
              <span class="text-[11px] font-bold text-vgreen">Inspect Alert →</span>
            </a>
          `).join('')}
        </div>
      </section>

      <!-- 4 Visible FAQs -->
      <section class="space-y-3">
        <h2 class="text-lg sm:text-xl font-extrabold text-navy dark:text-white">❓ Frequently Asked Questions</h2>
        ${alertsFaqs.map(f => `
          <details class="p-4 rounded-2xl bg-slate-50 dark:bg-black/25 border border-slate-200 dark:border-white/10" open>
            <summary class="font-extrabold text-sm sm:text-base text-navy dark:text-white cursor-pointer">${escapeHtml(f.q)}</summary>
            <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">${escapeHtml(f.a)}</p>
          </details>
        `).join('')}
      </section>

      <!-- 6+ Related Internal Links -->
      <section class="pt-5 border-t border-slate-100 dark:border-white/10 space-y-3">
        <h2 class="text-sm font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">More Scam Prevention Tools &amp; Guides</h2>
        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs sm:text-sm">
          <a href="/report-scam" class="p-3.5 rounded-xl bg-slate-50 dark:bg-black/25 border border-slate-200 dark:border-white/10 hover:border-vgreen font-bold text-navy dark:text-white flex justify-between"><span>📢 Report a Scam Worldwide</span><span class="text-vgreen">→</span></a>
          <a href="/tools/website-legitimacy-checker" class="p-3.5 rounded-xl bg-slate-50 dark:bg-black/25 border border-slate-200 dark:border-white/10 hover:border-vgreen font-bold text-navy dark:text-white flex justify-between"><span>🌐 Website Legitimacy Checker</span><span class="text-vgreen">→</span></a>
          <a href="/tools/phishing-email-sms-checker" class="p-3.5 rounded-xl bg-slate-50 dark:bg-black/25 border border-slate-200 dark:border-white/10 hover:border-vgreen font-bold text-navy dark:text-white flex justify-between"><span>📧 Phishing Email &amp; SMS Detector</span><span class="text-vgreen">→</span></a>
          <a href="/country/usa" class="p-3.5 rounded-xl bg-slate-50 dark:bg-black/25 border border-slate-200 dark:border-white/10 hover:border-vgreen font-bold text-navy dark:text-white flex justify-between"><span>🇺🇸 USA Scam Alerts</span><span class="text-vgreen">→</span></a>
          <a href="/country/india" class="p-3.5 rounded-xl bg-slate-50 dark:bg-black/25 border border-slate-200 dark:border-white/10 hover:border-vgreen font-bold text-navy dark:text-white flex justify-between"><span>🇮🇳 India Scam Alerts</span><span class="text-vgreen">→</span></a>
          <a href="/country/uk" class="p-3.5 rounded-xl bg-slate-50 dark:bg-black/25 border border-slate-200 dark:border-white/10 hover:border-vgreen font-bold text-navy dark:text-white flex justify-between"><span>🇬🇧 UK Scam Alerts</span><span class="text-vgreen">→</span></a>
        </div>
      </section>
    </article>
  `;

  const html = renderStaticShell({
    title,
    desc,
    canonicalUrl,
    jsonLdGraph,
    mainContentHtml,
    extraScripts: buildInteractiveAnalyzerScript('message', 'E-ZPass Reminder: Pay $6.99 unpaid toll balance tonight at https://ezpass-toll-settle.top')
  });

  fs.writeFileSync(path.join(distDir, 'scam-alerts.html'), html, 'utf-8');
}

// ---------------------------------------------------------------------------
// 9. Pre-render /report-scam.html (Emergency Golden Hour & Cybercrime Portals)
// ---------------------------------------------------------------------------
{
  const canonicalUrl = `${BASE_URL}/report-scam`;
  const title = 'How to Report a Scam Worldwide (Official Cybercrime Portals & Golden Hour Guide) | IsThisScamOrReal.com';
  const desc = 'Lost money to a scam, phishing link, or fake app? Follow the Golden Hour checklist and find official reporting portals (1930 India, FTC/IC3 USA, Action Fraud UK, CAFC, Scamwatch).';

  const reportFaqs = [
    {
      q: 'What is the Golden Hour after getting scammed financially?',
      a: 'The first 1 to 2 hours after a fraudulent bank, UPI, card, or wire transfer give banks and cybercrime cells the highest chance of freezing stolen money before scammers layer it out through mule accounts or crypto.'
    },
    {
      q: 'How do I report an online scam in India, USA, UK, Canada, or Australia?',
      a: 'India: Dial 1930 immediately and file at cybercrime.gov.in. USA: Report at ReportFraud.ftc.gov and ic3.gov. UK: Contact Action Fraud (0300 123 2040). Canada: Report to CAFC. Australia: File at Scamwatch.gov.au and Cyber.gov.au.'
    },
    {
      q: 'Should I pay a "cyber recovery specialist" on social media to get stolen crypto or funds back?',
      a: 'No. Anyone claiming they can hack back stolen cryptocurrency or frozen bank transfers for an upfront fee is running a secondary Recovery Scam. Only banks, card networks, and law enforcement can freeze or recall funds.'
    },
    {
      q: 'What evidence should I collect before calling my bank or police?',
      a: 'Save transaction IDs/UTR numbers, exact timestamps, scammer phone numbers or handles, URLs, wallet addresses, and full screenshots of chats without deleting the conversation yet.'
    }
  ];

  const jsonLdGraph = [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Report a Scam Worldwide', item: canonicalUrl }
      ]
    },
    {
      '@type': 'SoftwareApplication',
      name: 'Scam Evidence Checklist & URL Verifier',
      applicationCategory: 'SecurityApplication',
      operatingSystem: 'All',
      url: canonicalUrl,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }
    },
    {
      '@type': 'FAQPage',
      mainEntity: reportFaqs.map(f => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a }
      }))
    }
  ];

  const mainContentHtml = `
    <article class="bg-white dark:bg-[#0E1E38] rounded-[24px] p-6 sm:p-10 card3d border border-slate-100 dark:border-white/10 space-y-8">
      <nav aria-label="Breadcrumb" class="text-xs font-bold text-slate-400 flex flex-wrap items-center gap-1.5">
        <a href="/" class="hover:text-vgreen">Home</a>
        <span>›</span>
        <span class="text-navy dark:text-emerald-400">Report a Scam &amp; Emergency Response</span>
      </nav>

      <header class="border-b border-slate-100 dark:border-white/10 pb-6 space-y-3">
        <span class="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-widest text-red-600 uppercase bg-red-50 dark:bg-red-950/40 px-3 py-1 rounded-full border border-red-200 dark:border-red-800">📢 EMERGENCY RESPONSE • ACT IN THE GOLDEN HOUR</span>
        <h1 class="text-2xl sm:text-4xl font-extrabold text-navy dark:text-white leading-tight">How to Report a Scam Worldwide &amp; Freeze Compromised Accounts</h1>
        <p class="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">${escapeHtml(desc)}</p>
      </header>

      <!-- Above-the-fold Verdict & Emergency Golden Hour Checklist -->
      <section class="p-5 sm:p-6 rounded-2xl bg-red-50/85 dark:bg-red-950/25 border border-red-200 dark:border-red-900/40 space-y-3">
        <h2 class="text-base sm:text-xl font-extrabold text-red-900 dark:text-red-300">🚨 Emergency 4-Step Golden Hour Action Checklist</h2>
        <ol class="grid sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-slate-800 dark:text-slate-200 font-medium list-decimal list-inside">
          <li class="bg-white/85 dark:bg-black/25 p-3 rounded-xl border border-red-200/70 dark:border-red-900/30">Call your bank’s 24x7 fraud hotline immediately to freeze your card, UPI, or wire transfer.</li>
          <li class="bg-white/85 dark:bg-black/25 p-3 rounded-xl border border-red-200/70 dark:border-red-900/30">File with national cybercrime authorities (India: 1930 / cybercrime.gov.in; US: ic3.gov; UK: Action Fraud).</li>
          <li class="bg-white/85 dark:bg-black/25 p-3 rounded-xl border border-red-200/70 dark:border-red-900/30">Screenshot transaction IDs, URLs, phone numbers, and chat threads—never delete evidence before filing.</li>
          <li class="bg-white/85 dark:bg-black/25 p-3 rounded-xl border border-red-200/70 dark:border-red-900/30">Disconnect Wi-Fi and uninstall remote-access apps (AnyDesk/TeamViewer) or unknown .apk files right away.</li>
        </ol>
      </section>

      <!-- Quick Verify & Inspect URL / Message Tool -->
      <section class="p-5 sm:p-6 rounded-2xl bg-[#0A1931] text-white border border-white/10 space-y-4">
        <h2 class="text-base sm:text-lg font-extrabold text-emerald-300">🔍 Inspect the Scammer’s URL, Number, or Message Before Reporting</h2>
        <textarea id="intelInput" rows="2" placeholder="Paste the scam link, email sender, or message you received to generate red-flag notes..." class="w-full rounded-xl p-3 text-sm text-navy bg-white focus:outline-none focus:ring-2 focus:ring-vgreen"></textarea>
        <div class="flex flex-wrap gap-3">
          <button type="button" onclick="runLocalIntelCheck()" class="bg-vgreen hover:bg-vgreenDark text-white font-extrabold text-xs px-5 py-2.5 rounded-full transition">⚡ Inspect Evidence Indicators</button>
          <button type="button" onclick="loadSampleInput()" class="bg-white/10 hover:bg-white/20 text-white font-bold text-xs px-5 py-2.5 rounded-full transition">🧪 Load Sample Fraud Lure</button>
        </div>
        <div id="intelOutput" class="hidden"></div>
      </section>

      <!-- Official Cybercrime Reporting Portals -->
      <section class="space-y-4">
        <h2 class="text-lg sm:text-xl font-extrabold text-navy dark:text-white">🏛️ Official Government Fraud Reporting Portals by Country</h2>
        <div class="grid md:grid-cols-2 gap-4">
          ${INTEL_DATA.GLOBAL_REPORTING_DIRECTORY.map(region => `
            <div class="p-5 rounded-2xl bg-slate-50 dark:bg-black/25 border border-slate-200 dark:border-white/10 space-y-2.5">
              <h3 class="font-extrabold text-base text-navy dark:text-white">${region.flag} ${escapeHtml(region.country)}</h3>
              ${region.portals.map(p => `
                <div class="p-3 rounded-xl bg-white dark:bg-black/30 border border-slate-200 dark:border-white/10 text-xs">
                  <a href="${escapeAttr(p.url)}" target="_blank" rel="noopener noreferrer" class="font-extrabold text-vgreen hover:underline block">${escapeHtml(p.name)} ↗</a>
                  <p class="text-slate-600 dark:text-slate-300 mt-1">${escapeHtml(p.detail)}</p>
                </div>
              `).join('')}
            </div>
          `).join('')}
        </div>
      </section>

      <!-- 4 Visible FAQs -->
      <section class="space-y-3">
        <h2 class="text-lg sm:text-xl font-extrabold text-navy dark:text-white">❓ Frequently Asked Questions About Reporting Scams</h2>
        ${reportFaqs.map(f => `
          <details class="p-4 rounded-2xl bg-slate-50 dark:bg-black/25 border border-slate-200 dark:border-white/10" open>
            <summary class="font-extrabold text-sm sm:text-base text-navy dark:text-white cursor-pointer">${escapeHtml(f.q)}</summary>
            <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">${escapeHtml(f.a)}</p>
          </details>
        `).join('')}
      </section>

      <!-- 6+ Related Internal Links -->
      <section class="pt-5 border-t border-slate-100 dark:border-white/10 space-y-3">
        <h2 class="text-sm font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">Related Verification Tools &amp; Alert Guides</h2>
        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs sm:text-sm">
          <a href="/scam-alerts" class="p-3.5 rounded-xl bg-slate-50 dark:bg-black/25 border border-slate-200 dark:border-white/10 hover:border-vgreen font-bold text-navy dark:text-white flex justify-between"><span>🚨 Global Scam Alerts Directory</span><span class="text-vgreen">→</span></a>
          <a href="/tools/website-legitimacy-checker" class="p-3.5 rounded-xl bg-slate-50 dark:bg-black/25 border border-slate-200 dark:border-white/10 hover:border-vgreen font-bold text-navy dark:text-white flex justify-between"><span>🌐 Website Legitimacy Checker</span><span class="text-vgreen">→</span></a>
          <a href="/tools/app-legitimacy-checker" class="p-3.5 rounded-xl bg-slate-50 dark:bg-black/25 border border-slate-200 dark:border-white/10 hover:border-vgreen font-bold text-navy dark:text-white flex justify-between"><span>📱 App Legitimacy Checker</span><span class="text-vgreen">→</span></a>
          <a href="/tools/crypto-investment-scam-checker" class="p-3.5 rounded-xl bg-slate-50 dark:bg-black/25 border border-slate-200 dark:border-white/10 hover:border-vgreen font-bold text-navy dark:text-white flex justify-between"><span>🪙 Crypto &amp; Task-Scam Checker</span><span class="text-vgreen">→</span></a>
          <a href="/check/bank-kyc-update-sms" class="p-3.5 rounded-xl bg-slate-50 dark:bg-black/25 border border-slate-200 dark:border-white/10 hover:border-vgreen font-bold text-navy dark:text-white flex justify-between"><span>🏦 Bank KYC &amp; APK Scam Guide</span><span class="text-vgreen">→</span></a>
          <a href="/check/telegram-prepaid-task-scam" class="p-3.5 rounded-xl bg-slate-50 dark:bg-black/25 border border-slate-200 dark:border-white/10 hover:border-vgreen font-bold text-navy dark:text-white flex justify-between"><span>💼 Telegram Task Scam Guide</span><span class="text-vgreen">→</span></a>
        </div>
      </section>
    </article>
  `;

  const html = renderStaticShell({
    title,
    desc,
    canonicalUrl,
    jsonLdGraph,
    mainContentHtml,
    extraScripts: buildInteractiveAnalyzerScript('general', 'Dear customer, install SBI-KYC-Update.apk and share your AnyDesk code to avoid account block.')
  });

  fs.writeFileSync(path.join(distDir, 'report-scam.html'), html, 'utf-8');
}

console.log(
  `Pre-rendered ${routes.length} core routes, ${CATEGORIES.length} category hubs, ${COUNTRIES.length} country hubs, ${SCAMS_DB.length} scam detail pages, ${INTEL_DATA.TOOLS_HUB_PAGES.length} /tools/* hubs, ${INTEL_DATA.DOMAIN_CHECK_GUIDES.length} /check/* guides, /scam-alerts, and /report-scam in dist/`
);
