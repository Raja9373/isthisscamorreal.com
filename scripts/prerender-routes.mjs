import fs from 'fs';
import path from 'path';

const distDir = path.resolve(process.cwd(), 'dist');
const indexHtmlPath = path.join(distDir, 'index.html');

if (!fs.existsSync(indexHtmlPath)) {
  console.error('dist/index.html not found. Run vite build first.');
  process.exit(1);
}

const baseHtml = fs.readFileSync(indexHtmlPath, 'utf-8');
const BASE_URL = 'https://www.isthisscamorreal.com';

const routes = [
  {
    file: 'scam-database.html',
    viewId: 'view-scam-database',
    canonicalPath: 'scam-database',
    title: 'World Scampedia (2026) - 300+ Verified SMS, Link, Phone & Crypto Scams | IsThisScamOrReal.com',
    desc: 'Search 300+ verified global scams sourced from Wikipedia, FBI IC3, FTC, Action Fraud UK, I4C India, and Scamwatch Australia with red flags and helplines.'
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
    desc: 'Free embeddable scam checker widget, press badges, and cybersecurity awareness resources for journalists, educators, and NGOs.'
  }
];

function escapeAttr(str) {
  return str.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}

function escapeHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

for (const route of routes) {
  const fullUrl = `${BASE_URL}/${route.canonicalPath}`;
  let pageHtml = baseHtml;

  // 1. Replace <title>
  pageHtml = pageHtml.replace(/<title>.*?<\/title>/, `<title>${escapeHtml(route.title)}</title>`);

  // 2. Replace meta description
  pageHtml = pageHtml.replace(
    /<meta name="description" id="metaDescTag" content="[^"]*" \/>/,
    `<meta name="description" id="metaDescTag" content="${escapeAttr(route.desc)}" />`
  );

  // 3. Replace canonical URL
  pageHtml = pageHtml.replace(
    /<link rel="canonical" id="canonicalLinkTag" href="[^"]*" \/>/,
    `<link rel="canonical" id="canonicalLinkTag" href="${fullUrl}" />`
  );

  // 4. Replace OG & Twitter URL, title, description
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

  // 5. Hide #view-home and show the target view in raw HTML for instant crawler indexing
  pageHtml = pageHtml.replace(
    '<div id="view-home" class="view-section">',
    '<div id="view-home" class="view-section hidden">'
  );
  pageHtml = pageHtml.replace(
    `<div id="${route.viewId}" class="view-section hidden">`,
    `<div id="${route.viewId}" class="view-section">`
  );

  // 6. Inject BreadcrumbList JSON-LD for this route into #dynamicJsonLd
  const breadcrumbJson = JSON.stringify({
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

  const outPath = path.join(distDir, route.file);
  fs.writeFileSync(outPath, pageHtml, 'utf-8');
}

console.log(`Pre-rendered ${routes.length} static SEO route HTML files in dist/`);
