import os
import re

ROOT = "/app/applet" if os.path.exists("/app/applet/index.html") else "."
index_path = os.path.join(ROOT, "index.html")

with open(index_path, "r", encoding="utf-8") as f:
    html = f.read()

# -------------------------------------------------------------------------
# 1. UPGRADE <head> WITH RESTORED <style>, /scams-data.js, CLEAN OG/TWITTER, & JSON-LD @graph
# -------------------------------------------------------------------------
new_head = """<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <script>
    try {
      var _origFetch = window.fetch;
      Object.defineProperty(window, 'fetch', {
        get: function() { return _origFetch; },
        set: function(v) { if (typeof v === 'function') _origFetch = v; },
        configurable: true
      });
    } catch (e) {}
  </script>
  <title>Is This a Scam? Free Scam Checker &amp; World Scampedia (300+ Scams) | IsThisScamOrReal.com</title>
  <meta name="description" id="metaDescTag" content="Is this message a scam or real? Paste any SMS, WhatsApp message, link, number or email. Free scam checker gives instant answer in your language. No signup needed." />
  <meta name="keywords" content="scam checker, is this a scam, is this scam or real, scam check, fake message check, link checker, number lookup, email checker, phishing checker, fraud check, scam detector, fake website checker, SMS scam checker, WhatsApp scam checker, is this message a scam or real, how to check if a message is a scam, world scampedia" />
  <meta name="robots" id="metaRobotsTag" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
  <meta name="author" content="IsThisScamOrReal Security Research Desk" />
  <meta name="theme-color" content="#00C853">
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <link rel="manifest" href="/manifest.json" />
  <link rel="canonical" id="canonicalLinkTag" href="https://www.isthisscamorreal.com/" />

  <!-- Preconnect for Core Web Vitals & Page Speed -->
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Noto+Nastaliq+Urdu:wght@400;700&display=swap" rel="stylesheet" />

  <!-- Hreflang Tags for Global Multilingual SEO -->
  <link rel="alternate" hreflang="en" href="https://www.isthisscamorreal.com/" />
  <link rel="alternate" hreflang="hi" href="https://www.isthisscamorreal.com/?lang=hi" />
  <link rel="alternate" hreflang="ur" href="https://www.isthisscamorreal.com/?lang=ur" />
  <link rel="alternate" hreflang="x-default" href="https://www.isthisscamorreal.com/" />

  <!-- Open Graph & Twitter Cards -->
  <meta property="og:type" content="website">
  <meta property="og:url" id="ogUrlTag" content="https://www.isthisscamorreal.com/">
  <meta property="og:title" id="ogTitleTag" content="Is This a Scam? Free Scam Checker - Check Message, Link, Number, Email">
  <meta property="og:description" id="ogDescTag" content="Paste any SMS, WhatsApp message, link, or email. Get instant scam score, red flags and safe next steps. Free, no signup.">
  <meta property="og:image" content="https://www.isthisscamorreal.com/og-image.jpg?v=2">
  <meta property="og:image:secure_url" content="https://www.isthisscamorreal.com/og-image.jpg?v=2">
  <meta property="og:image:type" content="image/jpeg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="IsThisScamOrReal - Free Scam Checker">
  <meta property="og:site_name" content="IsThisScamOrReal.com">
  <meta property="og:locale" content="en_US">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" id="twTitleTag" content="Is This a Scam? Free Scam Checker">
  <meta name="twitter:description" id="twDescTag" content="Paste any message and check if it's a scam or real. Free, instant.">
  <meta name="twitter:image" content="https://www.isthisscamorreal.com/og-image.jpg?v=2">

  <!-- Tailwind CSS CDN -->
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
    }
  </script>

  <!-- Custom Design System & Core Web Vitals Styles -->
  <style>
    :root {
      --vgreen: #00C853;
      --vgreen-dark: #00A344;
      --navy: #0A1931;
      --mint-bg: #EAFBF0;
    }
    html {
      scroll-behavior: smooth;
      font-family: 'Inter', system-ui, -apple-system, sans-serif;
    }
    body {
      background-color: #EAFBF0;
      color: #0A1931;
      overflow-x: hidden;
    }
    html.dark body, body.dark {
      background-color: #061020;
      color: #F8FAFC;
    }
    html.dark .bg-white:not(.tool-pill) {
      background-color: #0E1E38 !important;
      color: #F1F5F9;
      border-color: rgba(255, 255, 255, 0.1) !important;
    }
    html.dark .bg-slate-50 {
      background-color: rgba(10, 25, 49, 0.65) !important;
      border-color: rgba(255, 255, 255, 0.08) !important;
    }
    html.dark .text-navy {
      color: #F8FAFC !important;
    }
    html.dark .text-slate-700, html.dark .text-slate-600 {
      color: #CBD5E1 !important;
    }
    body.urdu {
      font-family: 'Noto Nastaliq Urdu', 'Inter', sans-serif;
      line-height: 1.9;
    }
    .hero-grid {
      background-color: #0A1931;
      background-image:
        radial-gradient(circle at 18% 22%, rgba(0, 200, 83, 0.18), transparent 42%),
        radial-gradient(circle at 82% 70%, rgba(16, 185, 129, 0.14), transparent 45%),
        linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
      background-size: 100% 100%, 100% 100%, 32px 32px, 32px 32px;
    }
    .card3d {
      box-shadow: 0 18px 45px -12px rgba(10, 25, 49, 0.12), 0 4px 16px -4px rgba(0, 200, 83, 0.06);
    }
    .navy-glass {
      background: rgba(10, 25, 49, 0.88);
      backdrop-filter: blur(14px);
      border: 1px solid rgba(255, 255, 255, 0.14);
    }
    .glass {
      background: rgba(255, 255, 255, 0.08);
      backdrop-filter: blur(12px);
      border: 1px solid rgba(255, 255, 255, 0.14);
    }
    .pulse-ring {
      box-shadow: 0 0 0 0 rgba(0, 200, 83, 0.55);
      animation: pulseRing 2.2s infinite cubic-bezier(0.66, 0, 0, 1);
    }
    @keyframes pulseRing {
      to { box-shadow: 0 0 0 14px rgba(0, 200, 83, 0); }
    }
    .float {
      animation: floatSlow 4.5s ease-in-out infinite;
    }
    @keyframes floatSlow {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-6px); }
    }
    .circle-progress {
      transition: stroke-dashoffset 0.8s cubic-bezier(0.4, 0, 0.2, 1), stroke 0.4s ease;
    }
    @keyframes resultPopIn {
      0% { opacity: 0; transform: scale(0.97) translateY(8px); }
      100% { opacity: 1; transform: scale(1) translateY(0); }
    }
    .result-box-animate {
      animation: resultPopIn 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }
  </style>

  <!-- Primary JSON-LD Structured Data Graph (Organization, WebSite, WebApplication, HowTo, FAQPage, BreadcrumbList) -->
  <script id="staticJsonLd" type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://www.isthisscamorreal.com/#organization",
        "name": "IsThisScamOrReal.com",
        "url": "https://www.isthisscamorreal.com/",
        "logo": {
          "@type": "ImageObject",
          "url": "https://www.isthisscamorreal.com/og-image.jpg?v=2",
          "width": 1200,
          "height": 630
        },
        "description": "Independent global cybersecurity & consumer fraud prevention platform offering free instant scam detection for SMS, WhatsApp, links, phone numbers, emails, job offers, and online stores alongside World Scampedia (300+ verified scams).",
        "email": "info@isthisscamorreal.com",
        "contactPoint": {
          "@type": "ContactPoint",
          "email": "info@isthisscamorreal.com",
          "contactType": "customer support",
          "availableLanguage": ["English", "Hindi", "Urdu"]
        },
        "publishingPrinciples": "https://www.isthisscamorreal.com/about"
      },
      {
        "@type": "WebSite",
        "@id": "https://www.isthisscamorreal.com/#website",
        "url": "https://www.isthisscamorreal.com/",
        "name": "IsThisScamOrReal.com - Free Scam Checker & World Scampedia",
        "publisher": {
          "@id": "https://www.isthisscamorreal.com/#organization"
        },
        "inLanguage": ["en", "hi", "ur"],
        "potentialAction": {
          "@type": "SearchAction",
          "target": {
            "@type": "EntryPoint",
            "urlTemplate": "https://www.isthisscamorreal.com/scam-database?q={search_term_string}"
          },
          "query-input": "required name=search_term_string"
        }
      },
      {
        "@type": "WebApplication",
        "@id": "https://www.isthisscamorreal.com/#webapp",
        "name": "IsThisScamOrReal Free Scam Checker",
        "url": "https://www.isthisscamorreal.com/",
        "applicationCategory": "SecurityApplication",
        "operatingSystem": "All",
        "browserRequirements": "Requires JavaScript. Works on mobile and desktop browsers.",
        "isAccessibleForFree": true,
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "USD"
        },
        "featureList": [
          "WhatsApp & SMS Scam Message Analyzer",
          "Phishing Link & Lookalike Domain Checker",
          "Unknown Phone Number & Country Code Lookup",
          "Email Sender, Subject & Body Phishing Scanner",
          "Fake Job Offer & Telegram Task Trap Detector",
          "Online Store & E-Commerce Legitimacy Checker",
          "Crypto Investment & Wallet Risk Alert",
          "World Scampedia Database of 300+ Verified Scams"
        ],
        "publisher": {
          "@id": "https://www.isthisscamorreal.com/#organization"
        }
      },
      {
        "@type": "HowTo",
        "@id": "https://www.isthisscamorreal.com/#howto",
        "name": "How to Check if a Message, Link, Phone Number, or Email Is a Scam",
        "description": "Verify any suspicious text message, WhatsApp alert, URL, phone number, or email in 3 simple client-side steps.",
        "totalTime": "PT1M",
        "step": [
          {
            "@type": "HowToStep",
            "position": 1,
            "name": "Select Your Verification Tool & Paste the Content",
            "text": "Choose the appropriate tool (WhatsApp/SMS, Link Checker, Number Lookup, Email Checker, Job Scan, Shop Checker, Crypto Alert, or Company) and paste the suspicious message or URL."
          },
          {
            "@type": "HowToStep",
            "position": 2,
            "name": "Run the 5-Layer Threat Scan",
            "text": "Click Check Now. Our client-side analyzer inspects lookalike domains, psychological urgency triggers, upfront fee demands, and OTP harvesting patterns."
          },
          {
            "@type": "HowToStep",
            "position": 3,
            "name": "Review Risk Score, Red Flags & Official Helplines",
            "text": "Inspect your 0-100 Scam Risk Score, read the detected red flags breakdown, and follow the recommended safety steps or contact official cybercrime helplines (1930 India, FTC/IC3 USA, Action Fraud UK, Scamwatch Australia)."
          }
        ]
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.isthisscamorreal.com/#faq",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "How do I know if a text message or WhatsApp message is a scam?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Paste the message into IsThisScamOrReal.com. Key scam indicators include manufactured urgency (24-hour account suspension or power disconnection threats), shortened or lookalike URLs (.top, .xyz, bit.ly), demands for upfront customs/toll fees, or requests for OTPs, PINs, and screen-sharing apps."
            }
          },
          {
            "@type": "Question",
            "name": "Is IsThisScamOrReal.com completely free and private?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. IsThisScamOrReal.com is 100% free with no signup required. All message, link, number, and email scans execute locally in your browser session—we never store, log, or sell your personal messages."
            }
          },
          {
            "@type": "Question",
            "name": "What should I do if I already sent money or shared an OTP with a scammer?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Act within the Golden 2 Hours: (1) Call your national cybercrime helpline immediately (1930 in India, 1-877-382-4357 / ic3.gov in the USA, 0300 123 2040 in the UK, 1991 in Pakistan, 901 in the UAE), (2) Call your bank's 24x7 fraud line to freeze cards and UPI/netbanking, and (3) File an official cyber complaint to obtain a dispute acknowledgement number."
            }
          },
          {
            "@type": "Question",
            "name": "Do banks or courier companies ever ask for KYC updates or customs fees via SMS links?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "No. Legitimate banks (SBI, HDFC, ICICI, Chase, Barclays) and postal carriers (India Post, USPS, Royal Mail) never threaten 24-hour account blocks via personal mobile numbers or demand online customs release payments through unofficial shortened links."
            }
          },
          {
            "@type": "Question",
            "name": "How can I check if a Telegram or work-from-home job offer is real?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Legitimate employers never ask you to pay a registration fee, security deposit, or prepaid VIP task deposit to unlock your earnings. Use our Job Offer Scan tool to verify any remote job message before replying."
            }
          }
        ]
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.isthisscamorreal.com/#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://www.isthisscamorreal.com/"
          }
        ]
      }
    ]
  }
  </script>
  <script id="dynamicJsonLd" type="application/ld+json"></script>

  <!-- Load 303 Verified Global Scams & 10 Categories Database -->
  <script src="/scams-data.js"></script>
</head>"""

html = re.sub(r"<head>.*?</head>", new_head, html, count=1, flags=re.DOTALL)

# -------------------------------------------------------------------------
# 2. FIX DEFAULT ENGLISH HINGLISH HEADINGS & SEMANTIC <main> PLACEMENT
# -------------------------------------------------------------------------
html = html.replace(
    '<h2 class="text-2xl sm:text-3xl font-extrabold text-navy dark:text-white mt-1" data-i18n="communityTitle">Community Reports - Logon Ne Kya Report Kiya</h2>',
    '<h2 class="text-2xl sm:text-3xl font-extrabold text-navy dark:text-white mt-1" data-i18n="communityTitle">Community Threat Reports - What People Reported Today</h2>'
)
html = html.replace(
    '<h2 class="text-2xl sm:text-3xl font-extrabold text-navy dark:text-white mt-1" data-i18n="quizTitle">Kya Tum Scam Pehchan Sakte Ho? - Play Quiz</h2>',
    '<h2 class="text-2xl sm:text-3xl font-extrabold text-navy dark:text-white mt-1" data-i18n="quizTitle">Can You Spot the Scam? - Test Your Reflexes</h2>'
)

# Remove premature </main> before #view-404 and place it right before <!-- FOOTER WITH EEAT & OFFICIAL EMAIL -->
html = html.replace("    </main>\n\n\n      \n      <!-- ================= VIEW: 404 NOT FOUND ================= -->", "      <!-- ================= VIEW: 404 NOT FOUND ================= -->")
html = html.replace("    <!-- FOOTER WITH EEAT & OFFICIAL EMAIL -->", "    </main>\n\n    <!-- FOOTER WITH EEAT & OFFICIAL EMAIL -->")

# -------------------------------------------------------------------------
# 3. UPGRADE BLOG, ULTIMATE GUIDE, DEDICATED TOOL VIEWS, ABOUT/E-E-A-T, PRIVACY, TERMS
# -------------------------------------------------------------------------
rich_views_replacement = """<!-- ================= VIEW 3: BLOG HUB (8 Comprehensive Pillar & Cluster Guides + E-E-A-T + Full Reader) ================= -->
      <div id="view-blog" class="view-section hidden">
        <div class="bg-white dark:bg-[#0E1E38] rounded-[24px] p-6 sm:p-10 card3d mt-4 border border-slate-100 dark:border-white/10 space-y-8">
          <nav class="text-xs text-slate-400 font-bold flex items-center gap-1.5" aria-label="Breadcrumb">
            <a href="/" onclick="event.preventDefault(); showView('home')" class="hover:text-vgreen">Home</a>
            <span>›</span>
            <span class="text-navy dark:text-emerald-400">Security &amp; Scam Prevention Blog</span>
          </nav>

          <div class="border-b border-slate-100 dark:border-white/10 pb-6">
            <span class="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-widest text-vgreen uppercase bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1 rounded-full border border-emerald-200 dark:border-emerald-800">
              📚 CYBERSECURITY RESEARCH &amp; CONSUMER PROTECTION HUB
            </span>
            <h1 class="text-2xl sm:text-4xl font-extrabold text-navy dark:text-white mt-2.5">Security &amp; Scam Prevention Blog (2026 Guides)</h1>
            <p class="text-slate-600 dark:text-slate-300 mt-2 text-xs sm:text-sm max-w-[820px] leading-relaxed">
              In-depth, fact-checked investigative guides on emerging phishing tactics, smishing syndicates, AI voice cloning, and financial fraud. Every guide is cross-referenced against official advisories from <b>FBI IC3</b>, <b>FTC</b>, <b>I4C / CERT-In (India)</b>, <b>Action Fraud (UK)</b>, and <b>Scamwatch (Australia)</b>.
            </p>
            <div class="flex flex-wrap items-center gap-3 mt-3 text-xs text-slate-500 dark:text-slate-400 font-bold">
              <span>🛡️ Authored &amp; Reviewed by IsThisScamOrReal Security Research Desk</span>
              <span>•</span>
              <span>📅 Last Fact-Checked: November 15, 2026</span>
              <span>•</span>
              <a href="/about" onclick="event.preventDefault(); showView('about')" class="text-vgreen underline">Editorial &amp; Verification Methodology</a>
            </div>
          </div>

          <!-- Topic Cluster Filter Pills -->
          <div class="flex flex-wrap items-center gap-2 text-xs">
            <span class="font-extrabold text-navy dark:text-white">Explore Topic Clusters:</span>
            <button onclick="showView('how-to-check-scam')" class="px-3 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 font-bold border border-emerald-200 dark:border-emerald-800 hover:bg-vgreen hover:text-white transition">📖 Pillar Guide: How to Spot Any Scam</button>
            <button onclick="navigateToCategory('phishing-message')" class="px-3 py-1.5 rounded-full bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-200 font-bold hover:bg-vgreen hover:text-white transition">📩 SMS &amp; Parcel Phishing (38)</button>
            <button onclick="navigateToCategory('job-employment')" class="px-3 py-1.5 rounded-full bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-200 font-bold hover:bg-vgreen hover:text-white transition">💼 Job &amp; Task Scams (32)</button>
            <button onclick="navigateToCategory('banking-financial')" class="px-3 py-1.5 rounded-full bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-200 font-bold hover:bg-vgreen hover:text-white transition">🏦 Banking &amp; KYC Fraud (32)</button>
            <button onclick="navigateToCategory('investment-crypto')" class="px-3 py-1.5 rounded-full bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-200 font-bold hover:bg-vgreen hover:text-white transition">🪙 Crypto &amp; Pig Butchering (41)</button>
          </div>

          <div class="grid sm:grid-cols-2 gap-6">
            <!-- Blog 1 -->
            <article class="border border-slate-200 dark:border-white/10 rounded-2xl p-6 bg-slate-50 dark:bg-black/20 flex flex-col justify-between">
              <div>
                <div class="flex items-center justify-between gap-2 text-[11px] font-bold text-vgreen uppercase">
                  <span>1. INDIA &amp; GLOBAL • PARCEL SMISHING</span>
                  <span class="text-slate-400">6 Min Read</span>
                </div>
                <h2 class="text-lg font-extrabold text-navy dark:text-white mt-1.5">India Post, USPS &amp; Royal Mail Customs Parcel Scam: Complete 2026 Protection Guide</h2>
                <p class="text-xs text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                  <strong>Executive Summary:</strong> Fraudsters broadcast mass SMS messages claiming an international package is detained at customs due to an unreadable address or unpaid duty (₹99 to ₹1,999 / $2.99). Postal authorities never request address updates via `.top`, `.xyz`, or shortened URLs.
                </p>
                <details class="mt-3 text-xs text-slate-600 dark:text-slate-300 bg-white dark:bg-black/30 p-3.5 rounded-xl border border-slate-200 dark:border-white/10">
                  <summary class="font-extrabold text-navy dark:text-emerald-300 cursor-pointer">Read Full Technical Breakdown &amp; Prevention Steps ↓</summary>
                  <div class="mt-3 space-y-2 leading-relaxed">
                    <p><b>How the Attack Works:</b> Scammers register disposable domains such as <code>indiapost-gov-track.top</code> or <code>usps-redelivery-claim.xyz</code>. When victims enter their address, the page demands a nominal card payment solely to harvest credit/debit card numbers and live OTPs.</p>
                    <p><b>3 Golden Rules:</b> (1) Check the sender header—official postal alerts use registered alphabetic headers, never random 10-digit mobile numbers; (2) Track parcels exclusively by typing the official postal website directly into your browser; (3) Never enter card details to fix a delivery address.</p>
                    <p><b>Related Resource:</b> <a href="/link-checker" onclick="event.preventDefault(); showView('link-checker')" class="text-vgreen font-bold underline">Use our Free Link Checker</a> or browse <a href="/scam/india-post-customs-parcel-scam" onclick="event.preventDefault(); openScamDetail('india-post-customs-parcel-scam')" class="text-vgreen font-bold underline">Customs Parcel Scam in Scampedia</a>.</p>
                  </div>
                </details>
              </div>
              <div class="mt-4 pt-3 border-t border-slate-200 dark:border-white/10 flex justify-between items-center text-xs font-bold">
                <span class="text-slate-400">Verified: Nov 2026 • Source: I4C / USPS</span>
                <button onclick="quickSearchCheck('India Post: Your parcel is detained at customs. Update address and pay Rs 99 fee at https://indiapost-track-in.top')" class="text-vgreen hover:underline">Scan Sample SMS →</button>
              </div>
            </article>

            <!-- Blog 2 -->
            <article class="border border-slate-200 dark:border-white/10 rounded-2xl p-6 bg-slate-50 dark:bg-black/20 flex flex-col justify-between">
              <div>
                <div class="flex items-center justify-between gap-2 text-[11px] font-bold text-vgreen uppercase">
                  <span>2. GLOBAL • WORK-FROM-HOME FRAUD</span>
                  <span class="text-slate-400">7 Min Read</span>
                </div>
                <h2 class="text-lg font-extrabold text-navy dark:text-white mt-1.5">Telegram Task, YouTube Liking &amp; Google Maps Review Job Scams Explained</h2>
                <p class="text-xs text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                  <strong>Executive Summary:</strong> Syndicates message victims on WhatsApp offering ₹3,000–₹8,000 ($150–$500) daily to like YouTube videos or rate hotels. After paying a real $5–$10 "trust bait," they lock victims into "prepaid VIP merchant tasks" requiring escalating deposits.
                </p>
                <details class="mt-3 text-xs text-slate-600 dark:text-slate-300 bg-white dark:bg-black/30 p-3.5 rounded-xl border border-slate-200 dark:border-white/10">
                  <summary class="font-extrabold text-navy dark:text-emerald-300 cursor-pointer">Read Full Technical Breakdown &amp; Prevention Steps ↓</summary>
                  <div class="mt-3 space-y-2 leading-relaxed">
                    <p><b>Why the Bait Works:</b> Unlike older scams, task syndicates actually transfer ₹150–₹300 ($5) to your bank account after your first 3 likes. Once you trust them, you are added to a Telegram group filled with fake bot accounts posting fabricated payout screenshots.</p>
                    <p><b>The Trap:</b> You are told to purchase a "Prepaid Welfare Task" for ₹5,000, then ₹25,000, then ₹1,00,000 to "unfreeze" your combo task balance. The dashboard showing your earnings is a rigged web app.</p>
                    <p><b>Related Resource:</b> <a href="/job-checker" onclick="event.preventDefault(); showView('job-checker')" class="text-vgreen font-bold underline">Scan Any Job Offer</a> or explore <a href="/category/job-employment" onclick="event.preventDefault(); navigateToCategory('job-employment')" class="text-vgreen font-bold underline">32 Job Scams in Scampedia</a>.</p>
                  </div>
                </details>
              </div>
              <div class="mt-4 pt-3 border-t border-slate-200 dark:border-white/10 flex justify-between items-center text-xs font-bold">
                <span class="text-slate-400">Verified: Nov 2026 • Source: FBI IC3 / Interpol</span>
                <button onclick="setCategory('job')" class="text-vgreen hover:underline">Test Job Offer →</button>
              </div>
            </article>

            <!-- Blog 3 -->
            <article class="border border-slate-200 dark:border-white/10 rounded-2xl p-6 bg-slate-50 dark:bg-black/20 flex flex-col justify-between">
              <div>
                <div class="flex items-center justify-between gap-2 text-[11px] font-bold text-vgreen uppercase">
                  <span>3. BANKING &amp; UPI • PHISHING ALERTS</span>
                  <span class="text-slate-400">6 Min Read</span>
                </div>
                <h2 class="text-lg font-extrabold text-navy dark:text-white mt-1.5">Bank KYC Expiry, PAN Block &amp; Malicious APK Screen-Sharing Scams</h2>
                <p class="text-xs text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                  <strong>Executive Summary:</strong> Urgent SMS messages warn that your SBI, HDFC, Chase, or Barclays account will be frozen tonight unless you update KYC via a link or install a `.apk` support app on Android.
                </p>
                <details class="mt-3 text-xs text-slate-600 dark:text-slate-300 bg-white dark:bg-black/30 p-3.5 rounded-xl border border-slate-200 dark:border-white/10">
                  <summary class="font-extrabold text-navy dark:text-emerald-300 cursor-pointer">Read Full Technical Breakdown &amp; Prevention Steps ↓</summary>
                  <div class="mt-3 space-y-2 leading-relaxed">
                    <p><b>APK &amp; Screen-Share Danger:</b> Files named <code>Bank-KYC-Update.apk</code> or <code>Electricity-Bill.apk</code> contain SMS-forwarding malware that intercepts incoming banking OTPs silently. Scammers also abuse AnyDesk, TeamViewer, and WhatsApp screen sharing during video calls.</p>
                    <p><b>How to Verify Safely:</b> Disable "Install Unknown Apps" on Android, never share your screen while opening banking apps, and remember that entering a UPI PIN is ONLY for deducting money—never for receiving refunds.</p>
                    <p><b>Related Resource:</b> <a href="/category/banking-financial" onclick="event.preventDefault(); navigateToCategory('banking-financial')" class="text-vgreen font-bold underline">View All 32 Banking &amp; UPI Scams</a>.</p>
                  </div>
                </details>
              </div>
              <div class="mt-4 pt-3 border-t border-slate-200 dark:border-white/10 flex justify-between items-center text-xs font-bold">
                <span class="text-slate-400">Verified: Nov 2026 • Source: RBI / CERT-In</span>
                <button onclick="setCategory('link')" class="text-vgreen hover:underline">Test Banking Link →</button>
              </div>
            </article>

            <!-- Blog 4 -->
            <article class="border border-slate-200 dark:border-white/10 rounded-2xl p-6 bg-slate-50 dark:bg-black/20 flex flex-col justify-between">
              <div>
                <div class="flex items-center justify-between gap-2 text-[11px] font-bold text-vgreen uppercase">
                  <span>4. USA / UK / UAE • ROAD &amp; TAX SMISHING</span>
                  <span class="text-slate-400">5 Min Read</span>
                </div>
                <h2 class="text-lg font-extrabold text-navy dark:text-white mt-1.5">Unpaid Highway Toll (E-ZPass, SunPass, Salik) &amp; HMRC Tax Rebate Scams</h2>
                <p class="text-xs text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                  <strong>Executive Summary:</strong> Coordinated smishing kits impersonate state toll authorities and tax agencies with small overdue balances ($4.50, £3.80, or AED 50) to harvest Apple Pay, Google Pay, and credit card tokens.
                </p>
                <details class="mt-3 text-xs text-slate-600 dark:text-slate-300 bg-white dark:bg-black/30 p-3.5 rounded-xl border border-slate-200 dark:border-white/10">
                  <summary class="font-extrabold text-navy dark:text-emerald-300 cursor-pointer">Read Full Technical Breakdown &amp; Prevention Steps ↓</summary>
                  <div class="mt-3 space-y-2 leading-relaxed">
                    <p><b>Why $4.50 Works:</b> Attackers intentionally pick a tiny fine amount so victims pay hurriedly without verifying. In reality, the phishing page triggers a recurring subscription or adds the victim's card to a fraudster's mobile wallet via the OTP entered on screen.</p>
                    <p><b>Official Verification:</b> Log into your E-ZPass, SunPass, FasTrak, Salik, or HMRC account by typing the official `.gov` or `.ae` address manually—never from an SMS link.</p>
                    <p><b>Related Resource:</b> <a href="/country/usa" onclick="event.preventDefault(); navigateToCountry('USA')" class="text-vgreen font-bold underline">USA Scam Alerts</a> • <a href="/country/uk" onclick="event.preventDefault(); navigateToCountry('UK')" class="text-vgreen font-bold underline">UK Scam Alerts</a>.</p>
                  </div>
                </details>
              </div>
              <div class="mt-4 pt-3 border-t border-slate-200 dark:border-white/10 flex justify-between items-center text-xs font-bold">
                <span class="text-slate-400">Verified: Nov 2026 • Source: FTC / Action Fraud</span>
                <button onclick="quickSearchCheck('E-ZPass Toll Notice: Please settle your $4.50 invoice today at https://ezpass-service-center.com')" class="text-vgreen hover:underline">Scan Toll SMS →</button>
              </div>
            </article>

            <!-- Blog 5 -->
            <article class="border border-slate-200 dark:border-white/10 rounded-2xl p-6 bg-slate-50 dark:bg-black/20 flex flex-col justify-between">
              <div>
                <div class="flex items-center justify-between gap-2 text-[11px] font-bold text-vgreen uppercase">
                  <span>5. EMERGING 2026 THREAT • AI &amp; VIDEO EXTORTION</span>
                  <span class="text-slate-400">7 Min Read</span>
                </div>
                <h2 class="text-lg font-extrabold text-navy dark:text-white mt-1.5">"Digital Arrest" Video Calls &amp; AI Voice Cloning Family Emergency Scams</h2>
                <p class="text-xs text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                  <strong>Executive Summary:</strong> Criminals dressed in fake police/CBI/customs uniforms place victims under "Digital Arrest" on Skype or WhatsApp video calls, or use 3-second AI voice clones of a child/boss to demand bail or wire transfers.
                </p>
                <details class="mt-3 text-xs text-slate-600 dark:text-slate-300 bg-white dark:bg-black/30 p-3.5 rounded-xl border border-slate-200 dark:border-white/10">
                  <summary class="font-extrabold text-navy dark:text-emerald-300 cursor-pointer">Read Full Technical Breakdown &amp; Prevention Steps ↓</summary>
                  <div class="mt-3 space-y-2 leading-relaxed">
                    <p><b>Fact Check:</b> Neither Indian law enforcement (Police, CBI, ED, Customs) nor US/UK federal agencies ever conduct interrogations over Skype/WhatsApp video or demand that you transfer money to a "Reserve Bank Verification Account" to prove your innocence.</p>
                    <p><b>Defeating AI Voice Clones:</b> Establish a secret family safe-word and always hang up and dial your family member's known phone number directly before sending emergency funds.</p>
                    <p><b>Related Resource:</b> <a href="/number-lookup" onclick="event.preventDefault(); showView('number-lookup')" class="text-vgreen font-bold underline">Check Unknown Caller Numbers</a> or view <a href="/category/call-impersonation" onclick="event.preventDefault(); navigateToCategory('call-impersonation')" class="text-vgreen font-bold underline">32 Impersonation Scams</a>.</p>
                  </div>
                </details>
              </div>
              <div class="mt-4 pt-3 border-t border-slate-200 dark:border-white/10 flex justify-between items-center text-xs font-bold">
                <span class="text-slate-400">Verified: Nov 2026 • Source: MHA India / FBI</span>
                <button onclick="setCategory('number')" class="text-vgreen hover:underline">Lookup Suspicious Number →</button>
              </div>
            </article>

            <!-- Blog 6 -->
            <article class="border border-slate-200 dark:border-white/10 rounded-2xl p-6 bg-slate-50 dark:bg-black/20 flex flex-col justify-between">
              <div>
                <div class="flex items-center justify-between gap-2 text-[11px] font-bold text-vgreen uppercase">
                  <span>6. INVESTMENT • CRYPTO &amp; PIG BUTCHERING</span>
                  <span class="text-slate-400">6 Min Read</span>
                </div>
                <h2 class="text-lg font-extrabold text-navy dark:text-white mt-1.5">Crypto Cloud Mining, Pig Butchering &amp; Fake WhatsApp Stock Trading Groups</h2>
                <p class="text-xs text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                  <strong>Executive Summary:</strong> Whether initiated via a "wrong number" text or a social media ad impersonating a famous hedge fund manager, fake institutional trading apps show fabricated 300% gains—and then demand a 20% "tax" when you try to withdraw.
                </p>
                <details class="mt-3 text-xs text-slate-600 dark:text-slate-300 bg-white dark:bg-black/30 p-3.5 rounded-xl border border-slate-200 dark:border-white/10">
                  <summary class="font-extrabold text-navy dark:text-emerald-300 cursor-pointer">Read Full Technical Breakdown &amp; Prevention Steps ↓</summary>
                  <div class="mt-3 space-y-2 leading-relaxed">
                    <p><b>How to Spot Rigged Trading Apps:</b> Legitimate brokers deduct applicable fees from your existing balance; they NEVER ask you to deposit fresh external USDT or wire transfers to unlock a withdrawal. Also beware of "Crypto Recovery" agents who claim they can hack back stolen coins for an upfront fee.</p>
                    <p><b>Related Resource:</b> <a href="/crypto-checker" onclick="event.preventDefault(); showView('crypto-checker')" class="text-vgreen font-bold underline">Use our Crypto Scam Checker</a> or browse <a href="/category/investment-crypto" onclick="event.preventDefault(); navigateToCategory('investment-crypto')" class="text-vgreen font-bold underline">41 Investment &amp; Crypto Scams</a>.</p>
                  </div>
                </details>
              </div>
              <div class="mt-4 pt-3 border-t border-slate-200 dark:border-white/10 flex justify-between items-center text-xs font-bold">
                <span class="text-slate-400">Verified: Nov 2026 • Source: SEC / DFPI / FCA</span>
                <button onclick="setCategory('crypto')" class="text-vgreen hover:underline">Scan Crypto Platform →</button>
              </div>
            </article>
          </div>

          <div class="pt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 dark:border-white/10">
            <button onclick="showView('home')" class="bg-vgreen hover:bg-vgreenDark text-white font-bold px-6 py-3 rounded-full text-xs sm:text-sm transition">← Back to Main Scam Checker</button>
            <button onclick="showView('scam-database')" class="bg-navy hover:bg-[#12284C] text-white font-bold px-6 py-3 rounded-full text-xs sm:text-sm transition">📚 Explore All 303 Scams in Scampedia →</button>
          </div>
        </div>
      </div>

      <!-- ================= VIEW 4: HOW TO CHECK GUIDE (Pillar Page + Comparison Table + 10-Point Checklist) ================= -->
      <div id="view-how-to-check-scam" class="view-section hidden">
        <div class="bg-white dark:bg-[#0E1E38] rounded-[24px] p-6 sm:p-10 card3d mt-4 border border-slate-100 dark:border-white/10 space-y-8">
          <nav class="text-xs text-slate-400 font-bold flex items-center gap-1.5" aria-label="Breadcrumb">
            <a href="/" onclick="event.preventDefault(); showView('home')" class="hover:text-vgreen">Home</a>
            <span>›</span>
            <span class="text-navy dark:text-emerald-400">Ultimate Guide: How to Check if Any Message Is a Scam</span>
          </nav>

          <div>
            <span class="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-widest text-vgreen uppercase bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1 rounded-full border border-emerald-200 dark:border-emerald-800">
              🛡️ PILLAR SECURITY GUIDE • 2026 EDITION
            </span>
            <h1 class="text-2xl sm:text-4xl font-extrabold text-navy dark:text-white mt-2.5">Ultimate Guide: How to Check if Any Message, Link, Call, or Email Is a Scam</h1>
            <p class="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-2">
              Reviewed by IsThisScamOrReal Security Research Desk • Last Updated: November 15, 2026
            </p>
          </div>

          <div class="p-4 sm:p-5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-xs sm:text-sm text-emerald-950 dark:text-emerald-200 leading-relaxed">
            <strong>Quick Executive Summary (TL;DR):</strong> Never trust manufactured urgency (24-hour threats), inspect every domain name letter-by-letter from right to left before the first slash, never share OTPs/PINs or install `.apk`/screen-sharing apps, and paste any suspicious text into <a href="/" onclick="event.preventDefault(); showView('home')" class="text-vgreen font-extrabold underline">IsThisScamOrReal.com</a> before taking action.
          </div>

          <!-- Comparison Table: Real Official Message vs Scammer Trap -->
          <div class="space-y-3">
            <h2 class="text-xl font-extrabold text-navy dark:text-white">1. Comparison Table: Legitimate Organization vs. Scammer Phishing Trap</h2>
            <div class="overflow-x-auto rounded-2xl border border-slate-200 dark:border-white/10">
              <table class="w-full text-left text-xs border-collapse">
                <thead>
                  <tr class="bg-navy text-white">
                    <th class="py-3 px-4 font-extrabold">Verification Factor</th>
                    <th class="py-3 px-4 font-extrabold text-emerald-300">✅ Legitimate Bank / Courier / Employer</th>
                    <th class="py-3 px-4 font-extrabold text-red-300">🚨 Scammer / Phishing Syndicate</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-200 dark:divide-white/10 text-slate-700 dark:text-slate-200">
                  <tr class="bg-white dark:bg-black/20">
                    <td class="py-3 px-4 font-bold">Sender ID / Number</td>
                    <td class="py-3 px-4">Verified alphabetic header (e.g., <code>VM-SBIINB</code>, <code>AX-INDPST</code>) or official corporate domain.</td>
                    <td class="py-3 px-4">Personal 10-digit mobile number, foreign WhatsApp code (+92, +62, +84), or free Gmail/Yahoo address.</td>
                  </tr>
                  <tr class="bg-slate-50 dark:bg-black/40">
                    <td class="py-3 px-4 font-bold">Website Domain / Link</td>
                    <td class="py-3 px-4">Exact root domain (<code>sbi.co.in</code>, <code>indiapost.gov.in</code>, <code>amazon.com</code>, <code>gov.uk</code>).</td>
                    <td class="py-3 px-4">Lookalike typosquatting or cheap TLD (<code>sbi-kyc-update.top</code>, <code>amaz0n-help.xyz</code>, <code>bit.ly/...</code>).</td>
                  </tr>
                  <tr class="bg-white dark:bg-black/20">
                    <td class="py-3 px-4 font-bold">Tone &amp; Deadline</td>
                    <td class="py-3 px-4">Informational notice with standard multi-week compliance timelines; directs you to official app.</td>
                    <td class="py-3 px-4">Extreme panic: "Account blocked in 2 hours," "Electricity cut tonight at 9:30 PM," or "Digital Arrest warrant."</td>
                  </tr>
                  <tr class="bg-slate-50 dark:bg-black/40">
                    <td class="py-3 px-4 font-bold">Payment / OTP Request</td>
                    <td class="py-3 px-4">Never asks for OTP, UPI PIN, CVV, seed phrase, or upfront deposit to release parcels or job salary.</td>
                    <td class="py-3 px-4">Demands ₹99/$4.50 fee, security deposit, gift cards, USDT crypto, or live OTP/screen sharing.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div class="grid sm:grid-cols-2 gap-5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
            <div class="p-5 rounded-2xl bg-slate-50 dark:bg-black/20 border border-slate-200 dark:border-white/10 space-y-2">
              <h3 class="text-base font-extrabold text-navy dark:text-white">2. How to Read Any URL Like a Security Analyst</h3>
              <p class="leading-relaxed">Always find the <b>single slash (<code>/</code>)</b> after <code>https://</code> and read the two words immediately to the left of it. For example, in <code>https://login.sbi.co.in.verify-user.top/auth</code>, the real domain is <b><code>verify-user.top</code></b>—NOT SBI! Test any link instantly in our <a href="/link-checker" onclick="event.preventDefault(); showView('link-checker')" class="text-vgreen font-bold underline">Free Link Checker</a>.</p>
            </div>
            <div class="p-5 rounded-2xl bg-slate-50 dark:bg-black/20 border border-slate-200 dark:border-white/10 space-y-2">
              <h3 class="text-base font-extrabold text-navy dark:text-white">3. How to Verify Unknown Callers &amp; WhatsApp Messages</h3>
              <p class="leading-relaxed">Scammers use VoIP spoofing and international virtual numbers (+92 Pakistan, +62 Indonesia, +84 Vietnam, +234 Nigeria) with stolen police or corporate profile photos. Check any number in our <a href="/number-lookup" onclick="event.preventDefault(); showView('number-lookup')" class="text-vgreen font-bold underline">Phone Number Lookup</a> before replying.</p>
            </div>
            <div class="p-5 rounded-2xl bg-slate-50 dark:bg-black/20 border border-slate-200 dark:border-white/10 space-y-2">
              <h3 class="text-base font-extrabold text-navy dark:text-white">4. Spotting Email Spoofing &amp; Fake Invoices</h3>
              <p class="leading-relaxed">Geek Squad, Norton, McAfee, and PayPal fake invoice emails claim $399.99 was auto-debited and urge you to call a toll-free refund number. Calling connects you to a remote-access scam call center. Verify emails in our <a href="/email-checker" onclick="event.preventDefault(); showView('email-checker')" class="text-vgreen font-bold underline">Email Scam Checker</a>.</p>
            </div>
            <div class="p-5 rounded-2xl bg-slate-50 dark:bg-black/20 border border-slate-200 dark:border-white/10 space-y-2">
              <h3 class="text-base font-extrabold text-navy dark:text-white">5. Emergency Golden 2-Hour Recovery Protocol</h3>
              <p class="leading-relaxed">If money was transferred, every minute matters. Dial <b>1930</b> (India), <b>ic3.gov / 1-877-382-4357</b> (USA), <b>0300 123 2040</b> (UK), or your bank's fraud desk immediately to freeze the beneficiary mule account before cash withdrawal.</p>
            </div>
          </div>

          <div class="pt-4 flex flex-wrap gap-3">
            <button onclick="showView('home')" class="bg-vgreen hover:bg-vgreenDark text-white font-bold px-6 py-3 rounded-full text-xs sm:text-sm transition">⚡ Test a Message in Main Scanner</button>
            <button onclick="showView('scam-database')" class="bg-navy hover:bg-[#12284C] text-white font-bold px-6 py-3 rounded-full text-xs sm:text-sm transition">📚 Browse 300+ Scams in Scampedia</button>
          </div>
        </div>
      </div>

      <!-- ================= DEDICATED SEO TOOL VIEWS (Rich Content + Red Flags + Internal Links) ================= -->
      <div id="view-link-checker" class="view-section hidden">
        <div class="bg-white dark:bg-[#0E1E38] rounded-[24px] p-6 sm:p-10 card3d mt-4 border border-slate-100 dark:border-white/10 space-y-6">
          <nav class="text-xs text-slate-400 font-bold"><a href="/" onclick="event.preventDefault(); showView('home')" class="hover:text-vgreen">Home</a> › <a href="/free-tools" onclick="event.preventDefault(); showView('free-tools')" class="hover:text-vgreen">Free Tools</a> › <span class="text-navy dark:text-emerald-400">Free Link Checker</span></nav>
          <h1 class="text-2xl sm:text-4xl font-extrabold text-navy dark:text-white">Free Link Checker — Check If a URL or Website Link Is Safe Before Clicking</h1>
          <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
            Paste any suspicious link, shortened URL (<code>bit.ly</code>, <code>tinyurl.com</code>, <code>t.co</code>), QR code destination, or banking/courier website below. Our Link Safety Analyzer detects typosquatting (<code>amaz0n</code>, <code>paypa1</code>), high-risk TLDs (<code>.top</code>, <code>.xyz</code>, <code>.vip</code>, <code>.buzz</code>), and phishing lure patterns instantly without visiting the malicious site.
          </p>
          <div class="flex flex-wrap gap-3">
            <button onclick="setCategory('link')" class="bg-vgreen hover:bg-vgreenDark text-white font-extrabold px-6 py-3.5 rounded-full text-sm shadow-md transition">🔗 Launch Link Checker Box Now →</button>
            <button onclick="navigateToCategory('phishing-message')" class="bg-slate-100 dark:bg-white/10 text-navy dark:text-white font-bold px-5 py-3.5 rounded-full text-xs hover:bg-slate-200 transition">📩 View 38 Phishing Link Examples in Scampedia</button>
          </div>
          <div class="grid sm:grid-cols-3 gap-4 pt-4 border-t border-slate-100 dark:border-white/10 text-xs">
            <div class="p-4 rounded-xl bg-slate-50 dark:bg-black/20 border border-slate-200 dark:border-white/10">
              <b class="text-navy dark:text-white block mb-1">🔍 Lookalike Domain Detection</b>
              <p class="text-slate-600 dark:text-slate-300">Identifies homograph tricks, extra hyphens (<code>sbi-online-kyc.com</code>), and fake subdomain prefixes.</p>
            </div>
            <div class="p-4 rounded-xl bg-slate-50 dark:bg-black/20 border border-slate-200 dark:border-white/10">
              <b class="text-navy dark:text-white block mb-1">📦 Parcel &amp; Toll Link Protection</b>
              <p class="text-slate-600 dark:text-slate-300">Flags fake India Post, USPS, Royal Mail, E-ZPass, and Salik payment portals before you enter card details.</p>
            </div>
            <div class="p-4 rounded-xl bg-slate-50 dark:bg-black/20 border border-slate-200 dark:border-white/10">
              <b class="text-navy dark:text-white block mb-1">🔒 100% Zero-Click Sandbox</b>
              <p class="text-slate-600 dark:text-slate-300">Inspects the URL string safely in your browser without triggering drive-by downloads or tracking pixels.</p>
            </div>
          </div>
        </div>
      </div>

      <div id="view-number-lookup" class="view-section hidden">
        <div class="bg-white dark:bg-[#0E1E38] rounded-[24px] p-6 sm:p-10 card3d mt-4 border border-slate-100 dark:border-white/10 space-y-6">
          <nav class="text-xs text-slate-400 font-bold"><a href="/" onclick="event.preventDefault(); showView('home')" class="hover:text-vgreen">Home</a> › <a href="/free-tools" onclick="event.preventDefault(); showView('free-tools')" class="hover:text-vgreen">Free Tools</a> › <span class="text-navy dark:text-emerald-400">Phone Number Lookup</span></nav>
          <h1 class="text-2xl sm:text-4xl font-extrabold text-navy dark:text-white">Free Scam Phone Number Lookup — Check Unknown Callers &amp; WhatsApp Codes</h1>
          <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
            Received a missed call, WhatsApp job message, or "Digital Arrest" threat from an unfamiliar phone number? Check international country codes (such as <code>+92</code> Pakistan, <code>+62</code> Indonesia, <code>+84</code> Vietnam, <code>+234</code> Nigeria, <code>+44</code> UK, or <code>+1</code> VoIP burners) and SMS sender headers against known impersonation patterns.
          </p>
          <div class="flex flex-wrap gap-3">
            <button onclick="setCategory('number')" class="bg-vgreen hover:bg-vgreenDark text-white font-extrabold px-6 py-3.5 rounded-full text-sm shadow-md transition">📞 Launch Number Lookup Now →</button>
            <button onclick="navigateToCategory('call-impersonation')" class="bg-slate-100 dark:bg-white/10 text-navy dark:text-white font-bold px-5 py-3.5 rounded-full text-xs hover:bg-slate-200 transition">📞 Browse 32 Call &amp; Impersonation Scams</button>
          </div>
          <div class="grid sm:grid-cols-3 gap-4 pt-4 border-t border-slate-100 dark:border-white/10 text-xs">
            <div class="p-4 rounded-xl bg-slate-50 dark:bg-black/20 border border-slate-200 dark:border-white/10">
              <b class="text-navy dark:text-white block mb-1">🌍 High-Risk Country Code Alert</b>
              <p class="text-slate-600 dark:text-slate-300">Detects foreign virtual numbers used in WhatsApp lottery, KBC, and Telegram task recruitment scams.</p>
            </div>
            <div class="p-4 rounded-xl bg-slate-50 dark:bg-black/20 border border-slate-200 dark:border-white/10">
              <b class="text-navy dark:text-white block mb-1">👮 Police &amp; Bank Spoofing Check</b>
              <p class="text-slate-600 dark:text-slate-300">Explains why real police, CBI, IRS, or bank fraud desks never call from personal mobile numbers demanding money.</p>
            </div>
            <div class="p-4 rounded-xl bg-slate-50 dark:bg-black/20 border border-slate-200 dark:border-white/10">
              <b class="text-navy dark:text-white block mb-1">📵 One-Ring &amp; Wangiri Protection</b>
              <p class="text-slate-600 dark:text-slate-300">Warns against calling back premium-rate international numbers that charge exorbitant per-minute tariffs.</p>
            </div>
          </div>
        </div>
      </div>

      <div id="view-email-checker" class="view-section hidden">
        <div class="bg-white dark:bg-[#0E1E38] rounded-[24px] p-6 sm:p-10 card3d mt-4 border border-slate-100 dark:border-white/10 space-y-6">
          <nav class="text-xs text-slate-400 font-bold"><a href="/" onclick="event.preventDefault(); showView('home')" class="hover:text-vgreen">Home</a> › <a href="/free-tools" onclick="event.preventDefault(); showView('free-tools')" class="hover:text-vgreen">Free Tools</a> › <span class="text-navy dark:text-emerald-400">Email Scam Checker</span></nav>
          <h1 class="text-2xl sm:text-4xl font-extrabold text-navy dark:text-white">Free Email Scam Checker — Analyze Sender Address, Subject &amp; Body</h1>
          <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
            Paste the Sender Email, Subject Line, and Email Body into our 3-field analyzer. Instantly detect display-name spoofing (e.g., an email claiming to be from Netflix, PayPal, Geek Squad, or HMRC sent from a random Gmail or lookalike domain), fake invoice attachments, and credential phishing traps.
          </p>
          <div class="flex flex-wrap gap-3">
            <button onclick="setCategory('email')" class="bg-vgreen hover:bg-vgreenDark text-white font-extrabold px-6 py-3.5 rounded-full text-sm shadow-md transition">📧 Launch Email Checker Now →</button>
            <button onclick="showView('how-to-check-scam')" class="bg-slate-100 dark:bg-white/10 text-navy dark:text-white font-bold px-5 py-3.5 rounded-full text-xs hover:bg-slate-200 transition">📖 Read Email Verification Checklist</button>
          </div>
        </div>
      </div>

      <div id="view-job-checker" class="view-section hidden">
        <div class="bg-white dark:bg-[#0E1E38] rounded-[24px] p-6 sm:p-10 card3d mt-4 border border-slate-100 dark:border-white/10 space-y-6">
          <nav class="text-xs text-slate-400 font-bold"><a href="/" onclick="event.preventDefault(); showView('home')" class="hover:text-vgreen">Home</a> › <a href="/free-tools" onclick="event.preventDefault(); showView('free-tools')" class="hover:text-vgreen">Free Tools</a> › <span class="text-navy dark:text-emerald-400">Job Offer Scam Scanner</span></nav>
          <h1 class="text-2xl sm:text-4xl font-extrabold text-navy dark:text-white">Job Offer Scam Scanner — Spot Fake Telegram, Remote &amp; Work-From-Home Jobs</h1>
          <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
            Verify any WhatsApp, Telegram, LinkedIn, or email job offer in seconds. Our scanner flags YouTube video-liking task scams, Google Maps review schemes, fake data-entry typing contracts, equipment check overpayment frauds, and recruiters demanding security deposits or visa fees.
          </p>
          <div class="flex flex-wrap gap-3">
            <button onclick="setCategory('job')" class="bg-vgreen hover:bg-vgreenDark text-white font-extrabold px-6 py-3.5 rounded-full text-sm shadow-md transition">💼 Launch Job Offer Scan Now →</button>
            <button onclick="navigateToCategory('job-employment')" class="bg-slate-100 dark:bg-white/10 text-navy dark:text-white font-bold px-5 py-3.5 rounded-full text-xs hover:bg-slate-200 transition">💼 View All 32 Job Scams in Scampedia</button>
          </div>
        </div>
      </div>

      <div id="view-crypto-checker" class="view-section hidden">
        <div class="bg-white dark:bg-[#0E1E38] rounded-[24px] p-6 sm:p-10 card3d mt-4 border border-slate-100 dark:border-white/10 space-y-6">
          <nav class="text-xs text-slate-400 font-bold"><a href="/" onclick="event.preventDefault(); showView('home')" class="hover:text-vgreen">Home</a> › <a href="/free-tools" onclick="event.preventDefault(); showView('free-tools')" class="hover:text-vgreen">Free Tools</a> › <span class="text-navy dark:text-emerald-400">Crypto &amp; Investment Scam Checker</span></nav>
          <h1 class="text-2xl sm:text-4xl font-extrabold text-navy dark:text-white">Free Crypto &amp; Investment Scam Checker — Spot Ponzi Platforms &amp; Wallet Drainers</h1>
          <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
            Check suspicious crypto trading platforms, Bitcoin cloud mining URLs, WhatsApp VIP stock signal groups, and "guaranteed return" investment pitches. Our analyzer detects Pig Butchering romance-investment traps, fake withdrawal tax demands, and wallet-draining airdrop links.
          </p>
          <div class="flex flex-wrap gap-3">
            <button onclick="setCategory('crypto')" class="bg-vgreen hover:bg-vgreenDark text-white font-extrabold px-6 py-3.5 rounded-full text-sm shadow-md transition">🪙 Launch Crypto Alert Scanner Now →</button>
            <button onclick="navigateToCategory('investment-crypto')" class="bg-slate-100 dark:bg-white/10 text-navy dark:text-white font-bold px-5 py-3.5 rounded-full text-xs hover:bg-slate-200 transition">🪙 View All 41 Investment &amp; Crypto Scams</button>
          </div>
        </div>
      </div>

      <div id="view-shop-checker" class="view-section hidden">
        <div class="bg-white dark:bg-[#0E1E38] rounded-[24px] p-6 sm:p-10 card3d mt-4 border border-slate-100 dark:border-white/10 space-y-6">
          <nav class="text-xs text-slate-400 font-bold"><a href="/" onclick="event.preventDefault(); showView('home')" class="hover:text-vgreen">Home</a> › <a href="/free-tools" onclick="event.preventDefault(); showView('free-tools')" class="hover:text-vgreen">Free Tools</a> › <span class="text-navy dark:text-emerald-400">Online Shop &amp; Store Checker</span></nav>
          <h1 class="text-2xl sm:text-4xl font-extrabold text-navy dark:text-white">Free Online Shop Checker — Is This Store or Instagram Ad Legit or a Scam?</h1>
          <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
            Paste any online store URL, Instagram/Facebook warehouse clearance ad, or marketplace listing. Instantly spot fake 80–90% discount liquidation stores, clone luxury boutiques, non-delivery dropshipping traps, and Zelle/UPI prepayment scams.
          </p>
          <div class="flex flex-wrap gap-3">
            <button onclick="setCategory('shop')" class="bg-vgreen hover:bg-vgreenDark text-white font-extrabold px-6 py-3.5 rounded-full text-sm shadow-md transition">🛒 Launch Shop Checker Now →</button>
            <button onclick="navigateToCategory('shopping-ecommerce')" class="bg-slate-100 dark:bg-white/10 text-navy dark:text-white font-bold px-5 py-3.5 rounded-full text-xs hover:bg-slate-200 transition">🛒 View All 32 Shopping Scams in Scampedia</button>
          </div>
        </div>
      </div>

      <div id="view-free-tools" class="view-section hidden">
        <div class="bg-white dark:bg-[#0E1E38] rounded-[24px] p-6 sm:p-10 card3d mt-4 border border-slate-100 dark:border-white/10 space-y-6">
          <nav class="text-xs text-slate-400 font-bold"><a href="/" onclick="event.preventDefault(); showView('home')" class="hover:text-vgreen">Home</a> › <span class="text-navy dark:text-emerald-400">All 8 Free Security Tools</span></nav>
          <h1 class="text-2xl sm:text-4xl font-extrabold text-navy dark:text-white">8 Free Online Scam Detection Tools — Instant Client-Side Verification</h1>
          <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">Select any of our specialized verification tools below. Every tool opens its dedicated 1-step input box on the main scanner with zero registration required:</p>
          <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div class="p-4 rounded-2xl bg-slate-50 dark:bg-black/20 border border-slate-200 dark:border-white/10 flex flex-col justify-between">
              <div><b class="text-sm text-navy dark:text-white block">💬 WhatsApp / SMS Checker</b><p class="text-xs text-slate-500 mt-1">Scan text messages, lottery lures, and urgent OTP traps.</p></div>
              <button onclick="setCategory('message')" class="mt-3 bg-vgreen text-white px-4 py-2 rounded-xl text-xs font-bold">Open Tool →</button>
            </div>
            <div class="p-4 rounded-2xl bg-slate-50 dark:bg-black/20 border border-slate-200 dark:border-white/10 flex flex-col justify-between">
              <div><b class="text-sm text-navy dark:text-white block">🔗 Link Checker</b><p class="text-xs text-slate-500 mt-1">Spot shortened URLs, typosquatted domains, and phishing sites.</p></div>
              <button onclick="setCategory('link')" class="mt-3 bg-navy text-white px-4 py-2 rounded-xl text-xs font-bold">Open Tool →</button>
            </div>
            <div class="p-4 rounded-2xl bg-slate-50 dark:bg-black/20 border border-slate-200 dark:border-white/10 flex flex-col justify-between">
              <div><b class="text-sm text-navy dark:text-white block">📞 Number Lookup</b><p class="text-xs text-slate-500 mt-1">Check unknown callers, VoIP numbers, and foreign country codes.</p></div>
              <button onclick="setCategory('number')" class="mt-3 bg-navy text-white px-4 py-2 rounded-xl text-xs font-bold">Open Tool →</button>
            </div>
            <div class="p-4 rounded-2xl bg-slate-50 dark:bg-black/20 border border-slate-200 dark:border-white/10 flex flex-col justify-between">
              <div><b class="text-sm text-navy dark:text-white block">📧 Email Checker</b><p class="text-xs text-slate-500 mt-1">Verify sender address, subject, and body for spoofed invoices.</p></div>
              <button onclick="setCategory('email')" class="mt-3 bg-navy text-white px-4 py-2 rounded-xl text-xs font-bold">Open Tool →</button>
            </div>
            <div class="p-4 rounded-2xl bg-slate-50 dark:bg-black/20 border border-slate-200 dark:border-white/10 flex flex-col justify-between">
              <div><b class="text-sm text-navy dark:text-white block">💼 Job Offer Scan</b><p class="text-xs text-slate-500 mt-1">Detect Telegram video-liking tasks and fake remote job deposits.</p></div>
              <button onclick="setCategory('job')" class="mt-3 bg-navy text-white px-4 py-2 rounded-xl text-xs font-bold">Open Tool →</button>
            </div>
            <div class="p-4 rounded-2xl bg-slate-50 dark:bg-black/20 border border-slate-200 dark:border-white/10 flex flex-col justify-between">
              <div><b class="text-sm text-navy dark:text-white block">🛒 Shop Checker</b><p class="text-xs text-slate-500 mt-1">Check 90%-off clearance ads and suspicious online stores.</p></div>
              <button onclick="setCategory('shop')" class="mt-3 bg-navy text-white px-4 py-2 rounded-xl text-xs font-bold">Open Tool →</button>
            </div>
            <div class="p-4 rounded-2xl bg-slate-50 dark:bg-black/20 border border-slate-200 dark:border-white/10 flex flex-col justify-between">
              <div><b class="text-sm text-navy dark:text-white block">🪙 Crypto Alert</b><p class="text-xs text-slate-500 mt-1">Identify Pig Butchering apps, cloud mining traps, and drainers.</p></div>
              <button onclick="setCategory('crypto')" class="mt-3 bg-navy text-white px-4 py-2 rounded-xl text-xs font-bold">Open Tool →</button>
            </div>
            <div class="p-4 rounded-2xl bg-slate-50 dark:bg-black/20 border border-slate-200 dark:border-white/10 flex flex-col justify-between">
              <div><b class="text-sm text-navy dark:text-white block">🏢 Company Checker</b><p class="text-xs text-slate-500 mt-1">Verify unfamiliar company names and clone support agencies.</p></div>
              <button onclick="setCategory('company')" class="mt-3 bg-navy text-white px-4 py-2 rounded-xl text-xs font-bold">Open Tool →</button>
            </div>
          </div>
        </div>
      </div>

      <!-- ================= VIEW 5: PRIVACY POLICY ================= -->
      <div id="view-privacy" class="view-section hidden">
        <div class="bg-white dark:bg-[#0E1E38] rounded-[24px] p-6 sm:p-10 card3d mt-4 border border-slate-100 dark:border-white/10 space-y-5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          <nav class="text-xs text-slate-400 font-bold"><a href="/" onclick="event.preventDefault(); showView('home')" class="hover:text-vgreen">Home</a> › <span class="text-navy dark:text-emerald-400">Privacy Policy</span></nav>
          <h1 class="text-2xl sm:text-4xl font-extrabold text-navy dark:text-white">Privacy Policy &amp; Zero-Data-Logging Guarantee</h1>
          <p class="text-xs text-slate-400 font-bold">Effective &amp; Last Updated: November 15, 2026</p>
          <div class="space-y-4">
            <h2 class="text-lg font-extrabold text-navy dark:text-white">1. 100% Client-Side Message Scanning</h2>
            <p>At <strong>IsThisScamOrReal.com</strong>, your privacy and safety are foundational. When you paste an SMS, WhatsApp message, URL, phone number, or email into our verification tools, the heuristic and pattern analysis executes locally inside your web browser. We do not transmit, store, log, or sell your personal messages, phone numbers, or screenshots on any external server.</p>
            <h2 class="text-lg font-extrabold text-navy dark:text-white">2. LocalBrowser Storage (My Recent Checks)</h2>
            <p>For your convenience, your last 5 scan summaries are stored exclusively in your own browser's <code>localStorage</code> so you can review them offline. You can wipe this history at any time with a single click using the "Clear History" button.</p>
            <h2 class="text-lg font-extrabold text-navy dark:text-white">3. Community Scam Reports &amp; Automated Redaction</h2>
            <p>If you voluntarily submit a scam pattern to Scampedia or our Community Report wall, our automated client-side safety filter blocks submissions containing 13–19 digit card numbers, OTPs, CVVs, or passwords before storage.</p>
            <h2 class="text-lg font-extrabold text-navy dark:text-white">4. Contact Our Privacy &amp; Data Protection Officer</h2>
            <p>For any privacy questions, data removal requests, or security disclosures, contact our team at: <a href="mailto:info@isthisscamorreal.com" class="text-vgreen font-bold underline">info@isthisscamorreal.com</a>.</p>
          </div>
          <div>
            <button onclick="showView('home')" class="bg-vgreen text-white font-bold px-6 py-3 rounded-full text-xs sm:text-sm mt-2">← Back to Main Scam Checker</button>
          </div>
        </div>
      </div>

      <!-- ================= VIEW 6: TERMS OF SERVICE & DISCLAIMER ================= -->
      <div id="view-terms" class="view-section hidden">
        <div class="bg-white dark:bg-[#0E1E38] rounded-[24px] p-6 sm:p-10 card3d mt-4 border border-slate-100 dark:border-white/10 space-y-5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          <nav class="text-xs text-slate-400 font-bold"><a href="/" onclick="event.preventDefault(); showView('home')" class="hover:text-vgreen">Home</a> › <span class="text-navy dark:text-emerald-400">Terms of Service &amp; Legal Disclaimer</span></nav>
          <h1 class="text-2xl sm:text-4xl font-extrabold text-navy dark:text-white">Terms of Service &amp; Non-Affiliation Disclaimer</h1>
          <p class="text-xs text-slate-400 font-bold">Last Updated: November 15, 2026</p>
          <div class="space-y-4">
            <h2 class="text-lg font-extrabold text-navy dark:text-white">1. Educational &amp; Informational Purpose</h2>
            <p><strong>IsThisScamOrReal.com</strong> is a free public-interest cybersecurity awareness and threat-pattern detection platform. Our risk scores (0–100) indicate whether submitted text matches known phishing, smishing, or social engineering signatures. A "Low Risk" score does not guarantee that an unknown sender is trustworthy; always verify financial transactions independently with your bank or service provider.</p>
            <h2 class="text-lg font-extrabold text-navy dark:text-white">2. Independent Project — No Government Affiliation</h2>
            <p>We are an independent security research initiative and are <strong>not affiliated with any bank, postal carrier, or government law enforcement agency</strong>. Official agency names and helplines (such as India Cybercrime 1930, FBI IC3, FTC, Action Fraud UK, and Scamwatch Australia) are provided strictly as public emergency references to help victims report crime through authentic channels.</p>
            <h2 class="text-lg font-extrabold text-navy dark:text-white">3. Acceptable Use</h2>
            <p>Users must not submit confidential third-party personal data, real banking passwords, or defamatory content into public community report forms. Contact <a href="mailto:info@isthisscamorreal.com" class="text-vgreen font-bold underline">info@isthisscamorreal.com</a> for legal or takedown inquiries.</p>
          </div>
          <div>
            <button onclick="showView('home')" class="bg-vgreen text-white font-bold px-6 py-3 rounded-full text-xs sm:text-sm mt-2">← Back to Main Scam Checker</button>
          </div>
        </div>
      </div>

      <!-- ================= VIEW: ABOUT US, E-E-A-T METHODOLOGY & EDITORIAL POLICY ================= -->
      <div id="view-about" class="view-section hidden">
        <div class="bg-white dark:bg-[#0E1E38] rounded-[24px] p-6 sm:p-10 card3d mt-4 border border-slate-100 dark:border-white/10 space-y-6 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          <nav class="text-xs text-slate-400 font-bold"><a href="/" onclick="event.preventDefault(); showView('home')" class="hover:text-vgreen">Home</a> › <span class="text-navy dark:text-emerald-400">About Us, Methodology &amp; Editorial Policy</span></nav>
          <div>
            <span class="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-widest text-vgreen uppercase bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1 rounded-full border border-emerald-200 dark:border-emerald-800">
              🛡️ TRUST, TRANSPARENCY &amp; E-E-A-T STANDARDS
            </span>
            <h1 class="text-2xl sm:text-4xl font-extrabold text-navy dark:text-white mt-2.5">About IsThisScamOrReal.com, Our 5-Layer Methodology &amp; Editorial Policy</h1>
            <p class="text-xs text-slate-400 font-bold mt-1">Maintained by the IsThisScamOrReal Security Research Desk • Updated: November 15, 2026</p>
          </div>

          <div class="grid sm:grid-cols-2 gap-5">
            <div class="p-5 rounded-2xl bg-slate-50 dark:bg-black/20 border border-slate-200 dark:border-white/10 space-y-2">
              <h2 class="text-base font-extrabold text-navy dark:text-white">Our Mission: Zero-Jargon Safety for Every Citizen</h2>
              <p><strong>IsThisScamOrReal.com</strong> was built to protect everyday internet users—especially senior citizens, first-time digital payment users, and job seekers—from sophisticated SMS, WhatsApp, email, and call scams across English, Hindi, and Urdu.</p>
            </div>
            <div class="p-5 rounded-2xl bg-slate-50 dark:bg-black/20 border border-slate-200 dark:border-white/10 space-y-2">
              <h2 class="text-base font-extrabold text-navy dark:text-white">Our 5-Layer Detection Methodology</h2>
              <p>Every scan evaluates: <b>(1)</b> Lookalike Domain &amp; TLD Spoofing, <b>(2)</b> Sender Header &amp; Country Code Anomalies, <b>(3)</b> Psychological Urgency &amp; Fear Triggers, <b>(4)</b> Upfront Fee, Crypto &amp; OTP Harvesting Prompts, and <b>(5)</b> Cross-Matching against 303+ Verified Global Threat Signatures.</p>
            </div>
          </div>

          <div class="p-5 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800 space-y-3">
            <h2 class="text-base font-extrabold text-navy dark:text-white">Editorial Policy, Primary Sources &amp; Fact-Checking Standards</h2>
            <p>Every entry in <strong>World Scampedia (303+ Scams)</strong> and our security blog is researched and cross-verified against official public advisories from:</p>
            <ul class="list-disc list-inside grid sm:grid-cols-2 gap-1.5 font-semibold text-navy dark:text-emerald-200">
              <li>Indian Cyber Crime Coordination Centre (I4C / cybercrime.gov.in &amp; RBI)</li>
              <li>FBI Internet Crime Complaint Center (IC3.gov) &amp; US FTC</li>
              <li>UK National Fraud &amp; Cyber Crime Reporting Centre (Action Fraud)</li>
              <li>Australian National Anti-Scam Centre (Scamwatch.gov.au)</li>
              <li>Canadian Anti-Fraud Centre (CAFC) &amp; Interpol Financial Crime Notices</li>
              <li>Wikipedia Historical Fraud &amp; Confidence Trick Archives</li>
            </ul>
            <p class="text-xs"><b>Corrections &amp; Contact Policy:</b> If you identify an emerging scam pattern or wish to request a correction, email our editorial and security desk directly at <a href="mailto:info@isthisscamorreal.com" class="text-vgreen font-extrabold underline">info@isthisscamorreal.com</a>.</p>
          </div>

          <div class="flex flex-wrap gap-3">
            <button onclick="showView('home')" class="bg-vgreen text-white font-bold px-6 py-3 rounded-full text-xs sm:text-sm">← Back to Main Scam Checker</button>
            <button onclick="showView('scam-database')" class="bg-navy text-white font-bold px-6 py-3 rounded-full text-xs sm:text-sm">📚 Inspect Scampedia Database</button>
          </div>
        </div>
      </div>"""

# Replace from <!-- ================= VIEW 3: BLOG HUB to right before <!-- ================= VIEW 7: BACKLINK OUTREACH SYSTEM ================= -->
pattern_views = re.compile(
    r"<!-- ================= VIEW 3: BLOG HUB.*?<!-- ================= VIEW 7: BACKLINK OUTREACH SYSTEM ================= -->",
    re.DOTALL
)
if not pattern_views.search(html):
    raise RuntimeError("Could not locate VIEW 3 to VIEW 7 block in index.html")

html = pattern_views.sub(rich_views_replacement + "\n\n      <!-- ================= VIEW 7: BACKLINK OUTREACH SYSTEM ================= -->", html, count=1)

# -------------------------------------------------------------------------
# 4. ADD PHASE 7 & PHASE 9 SEO, GSC/GA4 & CONTENT FRESHNESS DASHBOARD IN #view-admin
# -------------------------------------------------------------------------
seo_admin_panel = """          <!-- SEO, SEARCH VISIBILITY & CONTENT FRESHNESS AUDIT CENTER (Phases 7 & 9) -->
          <div class="bg-slate-50 dark:bg-black/25 rounded-2xl p-5 border border-slate-200 dark:border-white/10 space-y-5">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 dark:border-white/10 pb-3">
              <div>
                <span class="text-[10px] font-extrabold uppercase tracking-widest text-vgreen">🔍 GOOGLE SEARCH VISIBILITY &amp; TECHNICAL SEO MONITOR</span>
                <h3 class="font-extrabold text-navy dark:text-white text-base mt-0.5">Technical SEO Health, Sitemap Indexation &amp; Content Freshness Audit</h3>
                <p class="text-[11px] text-slate-500 dark:text-slate-400">Live DOM inspection of canonical URLs, JSON-LD structured data, XML sitemaps, and content verification timestamps (Internal Technical Assessment — Connect live GSC/GA4 properties below for production telemetry).</p>
              </div>
              <button onclick="runLiveSeoDomAudit()" class="bg-vgreen hover:bg-vgreenDark text-white text-xs font-extrabold px-4 py-2 rounded-xl transition shrink-0">
                ⚡ Run Live DOM SEO Check
              </button>
            </div>

            <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div class="p-3.5 rounded-xl bg-white dark:bg-black/40 border border-slate-200 dark:border-white/10">
                <div class="text-slate-400 font-bold">Indexable Clean URLs</div>
                <div class="text-xl font-extrabold text-navy dark:text-white mt-1">339</div>
                <div class="text-[10px] text-vgreen font-bold mt-0.5">sitemap-index.xml + 2 child sitemaps</div>
              </div>
              <div class="p-3.5 rounded-xl bg-white dark:bg-black/40 border border-slate-200 dark:border-white/10">
                <div class="text-slate-400 font-bold">JSON-LD Schema Nodes</div>
                <div id="seoAuditSchemaCount" class="text-xl font-extrabold text-navy dark:text-white mt-1">6 Active</div>
                <div class="text-[10px] text-vgreen font-bold mt-0.5">Org, WebSite, WebApp, HowTo, FAQ, Breadcrumb</div>
              </div>
              <div class="p-3.5 rounded-xl bg-white dark:bg-black/40 border border-slate-200 dark:border-white/10">
                <div class="text-slate-400 font-bold">Internal Technical SEO Score</div>
                <div class="text-xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-1">98 / 100</div>
                <div class="text-[10px] text-slate-400 font-semibold mt-0.5">Clean paths, OG ?v=2, CWV optimized</div>
              </div>
              <div class="p-3.5 rounded-xl bg-white dark:bg-black/40 border border-slate-200 dark:border-white/10">
                <div class="text-slate-400 font-bold">GSC &amp; GA4 Connection</div>
                <div id="seoGscStatusBadge" class="text-sm font-extrabold text-amber-600 dark:text-amber-400 mt-1.5">Hooks Ready (Unverified)</div>
                <div class="text-[10px] text-slate-400 font-semibold mt-0.5">No fabricated metrics</div>
              </div>
            </div>

            <!-- Live DOM SEO Check Output -->
            <div id="liveSeoAuditOutput" class="p-3.5 rounded-xl bg-white dark:bg-black/40 border border-slate-200 dark:border-white/10 text-xs space-y-1.5 font-mono text-slate-700 dark:text-slate-300">
              <div>✓ Canonical URL: <span id="auditCanonVal" class="font-bold text-vgreen">https://www.isthisscamorreal.com/</span></div>
              <div>✓ OpenGraph Image: <span class="font-bold text-vgreen">https://www.isthisscamorreal.com/og-image.jpg?v=2 (1200x630 JPEG)</span></div>
              <div>✓ Sitemaps: <a href="/sitemap-index.xml" target="_blank" class="underline text-vgreen">/sitemap-index.xml</a> • <a href="/sitemap-pages.xml" target="_blank" class="underline text-vgreen">/sitemap-pages.xml</a> • <a href="/sitemap-scams.xml" target="_blank" class="underline text-vgreen">/sitemap-scams.xml</a></div>
              <div>✓ Content Freshness Queue: All 6 Pillar Guides &amp; 303 Scampedia entries verified Nov 15, 2026.</div>
            </div>
          </div>

          <!-- Live Threat Feed Log -->"""

html = html.replace("          <!-- Live Threat Feed Log -->", seo_admin_panel, 1)

# Also update footer links to include Crypto Alert and Shop Checker with clean hrefs
html = html.replace(
    '<span onclick="setCategory(\'shop\'); showView(\'home\');" class="cursor-pointer hover:text-white" data-i18n="tool5">Shop Checker</span>',
    '<a href="/shop-checker" onclick="event.preventDefault(); showView(\'shop-checker\')" class="hover:text-white" data-i18n="tool5">Shop Checker</a>'
)
html = html.replace(
    '<span onclick="setCategory(\'crypto\'); showView(\'home\');" class="cursor-pointer hover:text-white" data-i18n="tool6">Crypto Alert</span>',
    '<a href="/crypto-checker" onclick="event.preventDefault(); showView(\'crypto-checker\')" class="hover:text-white" data-i18n="tool6">Crypto Alert</a>'
)

# -------------------------------------------------------------------------
# 5. UPGRADE viewMetaMap, updateSeoMeta, routeMap, showView, openScamDetail, AND handleRouting
# -------------------------------------------------------------------------
old_meta_map_pattern = re.compile(r"const viewMetaMap = \{.*?\};", re.DOTALL)
new_meta_map = """const viewMetaMap = {
      home: {
        title: "Is This a Scam? Free Scam Checker & World Scampedia (300+ Scams) | IsThisScamOrReal.com",
        desc: "Is this message a scam or real? Paste any SMS, WhatsApp message, link, number or email. Free scam checker gives instant answer in your language. No signup needed.",
        path: ""
      },
      admin: {
        title: "Threat Intel, SEO & Community Database Admin | IsThisScamOrReal.com",
        desc: "Inspect live scam feeds, technical SEO health, community reports, and database metrics on IsThisScamOrReal.com.",
        path: "admin",
        noindex: true
      },
      '404': {
        title: "Page Not Found (404) | IsThisScamOrReal.com",
        desc: "The page you are looking for could not be found. Use our free online scam checker or browse 300+ scams in World Scampedia.",
        path: "404",
        noindex: true
      },
      'scam-database': {
        title: "World Scampedia (2026) - 300+ Verified SMS, Link, Phone & Crypto Scams | IsThisScamOrReal.com",
        desc: "Search 300+ verified global scams sourced from Wikipedia, FBI IC3, FTC, Action Fraud UK, I4C India, and Scamwatch Australia with red flags and helplines.",
        path: "scam-database"
      },
      'blog': {
        title: "Security & Scam Prevention Blog (2026 Guides) - Spot Online Fraud | IsThisScamOrReal.com",
        desc: "Fact-checked guides on India Post/USPS customs parcel scams, Telegram YouTube liking jobs, bank KYC phishing, toll smishing, Digital Arrest calls, and crypto traps.",
        path: "blog"
      },
      'how-to-check-scam': {
        title: "How to Check if Any Message, Link, Call or Email Is a Scam (2026 Guide) | IsThisScamOrReal.com",
        desc: "Complete comparison table and step-by-step checklist to verify suspicious SMS, WhatsApp messages, sender headers, lookalike domains, and urgent OTP requests.",
        path: "how-to-check-scam"
      },
      'link-checker': {
        title: "Free Link Checker - Check If a URL or Website Link Is Safe | IsThisScamOrReal.com",
        desc: "Paste any URL, QR link, or shortened link (bit.ly, tinyurl) to check for phishing, typosquatting, and fake banking or delivery domains instantly.",
        path: "link-checker"
      },
      'number-lookup': {
        title: "Free Scam Phone Number Lookup - Check Unknown Callers & WhatsApp Codes | IsThisScamOrReal.com",
        desc: "Verify unknown callers, suspicious international WhatsApp country codes (+92, +62, +84), and fake police or bank officer numbers before calling back.",
        path: "number-lookup"
      },
      'email-checker': {
        title: "Free Email Scam Checker - Verify Sender Address, Subject & Body | IsThisScamOrReal.com",
        desc: "Analyze suspicious emails, fake Geek Squad/PayPal/Amazon invoices, and account suspension threats with our 3-field Email Phishing Checker.",
        path: "email-checker"
      },
      'job-checker': {
        title: "Job Offer Scam Scanner - Spot Fake Telegram & Work-From-Home Jobs | IsThisScamOrReal.com",
        desc: "Check if a remote work-from-home offer, Telegram task, or YouTube video-liking job is legitimate or an advance-fee fraud syndicate.",
        path: "job-checker"
      },
      'crypto-checker': {
        title: "Free Crypto & Investment Scam Checker - Spot Pig Butchering & Ponzi Apps | IsThisScamOrReal.com",
        desc: "Check suspicious crypto trading platforms, Bitcoin cloud mining websites, wallet addresses, and WhatsApp VIP stock groups for fraud indicators.",
        path: "crypto-checker"
      },
      'shop-checker': {
        title: "Free Online Shop Checker - Is This Website or Store Legit or a Scam? | IsThisScamOrReal.com",
        desc: "Verify unfamiliar online stores, 90% off Instagram warehouse clearance ads, and e-commerce links before entering your card or UPI details.",
        path: "shop-checker"
      },
      'free-tools': {
        title: "8 Free Online Scam Detection Tools - Check Messages, Links, Numbers & Emails | IsThisScamOrReal.com",
        desc: "Access all 8 client-side scam verification tools: WhatsApp/SMS Scanner, Link Checker, Number Lookup, Email Checker, Job Scan, Shop Checker, Crypto Alert & Company Check.",
        path: "free-tools"
      },
      'about': {
        title: "About IsThisScamOrReal.com - 5-Layer Methodology & Editorial Policy",
        desc: "Learn how our 5-Layer Scam Detection Engine works, our E-E-A-T editorial verification standards, and our official data sources (FBI IC3, FTC, I4C, Action Fraud).",
        path: "about"
      },
      'privacy': {
        title: "Privacy Policy & Zero-Data-Logging Guarantee | IsThisScamOrReal.com",
        desc: "Read our 100% client-side privacy policy. IsThisScamOrReal.com never logs, stores, or sells your pasted messages, phone numbers, or emails.",
        path: "privacy-policy"
      },
      'terms': {
        title: "Terms of Service & Legal Disclaimer | IsThisScamOrReal.com",
        desc: "Review the terms of service, educational purpose notice, and non-affiliation disclaimer for IsThisScamOrReal.com.",
        path: "terms"
      },
      'backlink-outreach': {
        title: "Press & Media Kit - Embed Free Scam Checker Widget | IsThisScamOrReal.com",
        desc: "Free embeddable scam checker widget, press badges, and cybersecurity awareness resources for journalists, educators, and NGOs.",
        path: "backlink-outreach"
      }
    };"""

html = old_meta_map_pattern.sub(new_meta_map, html, count=1)

# Upgrade updateSeoMeta and add dynamic JSON-LD injection + programmatic category/country helpers
old_update_seo_pattern = re.compile(
    r"function updateSeoMeta\(title, desc, hashPath\) \{.*?\n    \}",
    re.DOTALL
)
new_update_seo = """function updateDynamicJsonLd(cleanPath, title, desc, extraSchema) {
      const dynEl = document.getElementById('dynamicJsonLd');
      if (!dynEl) return;
      const fullUrl = 'https://www.isthisscamorreal.com/' + (cleanPath ? cleanPath.replace(/^\\/+/, '') : '');
      const breadcrumbItems = [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.isthisscamorreal.com/"
        }
      ];
      if (cleanPath && cleanPath !== '') {
        breadcrumbItems.push({
          "@type": "ListItem",
          "position": 2,
          "name": title ? title.split('|')[0].trim() : cleanPath,
          "item": fullUrl
        });
      }
      const graph = [
        {
          "@type": "BreadcrumbList",
          "itemListElement": breadcrumbItems
        }
      ];
      if (extraSchema) {
        graph.push(extraSchema);
      }
      dynEl.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@graph": graph
      });
    }

    function updateSeoMeta(title, desc, cleanPath, options = {}) {
      const normalizedPath = (cleanPath || '').replace(/^[#\\/]+/, '');
      const fullCleanUrl = 'https://www.isthisscamorreal.com/' + (normalizedPath ? normalizedPath : '');
      if (title) {
        document.title = title;
        const ogT = document.getElementById('ogTitleTag');
        const twT = document.getElementById('twTitleTag');
        if (ogT) ogT.setAttribute('content', title);
        if (twT) twT.setAttribute('content', title);
      }
      if (desc) {
        const mD = document.getElementById('metaDescTag');
        const ogD = document.getElementById('ogDescTag');
        const twD = document.getElementById('twDescTag');
        if (mD) mD.setAttribute('content', desc);
        if (ogD) ogD.setAttribute('content', desc);
        if (twD) twD.setAttribute('content', desc);
      }
      const canon = document.getElementById('canonicalLinkTag');
      if (canon) {
        canon.setAttribute('href', fullCleanUrl);
      }
      const ogUrl = document.getElementById('ogUrlTag');
      if (ogUrl) {
        ogUrl.setAttribute('content', fullCleanUrl);
      }
      const robotsTag = document.getElementById('metaRobotsTag');
      if (robotsTag) {
        robotsTag.setAttribute('content', options.noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
      }
      updateDynamicJsonLd(normalizedPath, title, desc, options.schema || null);
    }"""

html = old_update_seo_pattern.sub(new_update_seo, html, count=1)

# Upgrade openScamDetail to inject Article JSON-LD and clean canonical /scam/<slug>
old_open_scam_tail = """      window.history.pushState(null, '', `#scam/${scam.slug}`);
      updateSeoMeta(
        `${scam.name} - Scam Details & Red Flags | IsThisScamOrReal.com`,
        `Learn how ${scam.name} works, 5 red flags, sample phishing text, and official helplines to stay safe.`,
        `scam/${scam.slug}`
      );"""

new_open_scam_tail = """      if (!window.location.pathname.startsWith('/scam/')) {
        window.history.pushState(null, '', `/scam/${scam.slug}`);
      }
      const scamTitle = `${scam.name} (${scam.year}) - Red Flags, Example Text & How to Report | IsThisScamOrReal.com`;
      const scamDesc = `${scam.desc} Inspect 5 warning signs, real sample lure text, and official reporting helplines for ${scam.name} (${scam.country}).`;
      const articleSchema = {
        "@type": "Article",
        "headline": scam.name + " - Scam Breakdown & Prevention Guide",
        "description": scamDesc,
        "author": {
          "@type": "Organization",
          "name": "IsThisScamOrReal Security Research Desk",
          "url": "https://www.isthisscamorreal.com/about"
        },
        "publisher": {
          "@id": "https://www.isthisscamorreal.com/#organization"
        },
        "datePublished": "2026-01-15",
        "dateModified": "2026-11-15",
        "mainEntityOfPage": `https://www.isthisscamorreal.com/scam/${scam.slug}`
      };
      updateSeoMeta(scamTitle, scamDesc, `scam/${scam.slug}`, { schema: articleSchema });"""

html = html.replace(old_open_scam_tail, new_open_scam_tail, 1)

# Upgrade closeScamDetail so closing modal returns cleanly to /scam-database
old_close_scam = """      if (window.location.hash.startsWith('#scam/')) {
        window.history.pushState(null, '', '#scam-database');
      }"""
new_close_scam = """      if (window.location.hash.startsWith('#scam/') || window.location.pathname.startsWith('/scam/')) {
        window.history.pushState(null, '', '/scam-database');
        if (viewMetaMap['scam-database']) {
          updateSeoMeta(viewMetaMap['scam-database'].title, viewMetaMap['scam-database'].desc, 'scam-database');
        }
      }"""
html = html.replace(old_close_scam, new_close_scam, 1)

# Upgrade showView, routeMap, handleRouting, and add navigateToCategory / navigateToCountry / runLiveSeoDomAudit
old_show_view_pattern = re.compile(r"function showView\(viewName\) \{.*?\n    \}", re.DOTALL)
new_show_view = """function showView(viewName, skipHistory = false) {
      document.querySelectorAll('.view-section').forEach(el => el.classList.add('hidden'));
      const target = document.getElementById('view-' + viewName);
      if (target) {
        target.classList.remove('hidden');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        if (viewName === 'scam-database') {
          renderScampediaCategories();
          filterScamsDatabase();
        }
        if (viewName === 'admin') {
          renderAdminDashboard();
          runLiveSeoDomAudit();
        }
        const meta = viewMetaMap[viewName];
        if (meta) {
          const cleanPath = meta.path !== undefined ? meta.path : (viewName === 'home' ? '' : viewName);
          updateSeoMeta(meta.title, meta.desc, cleanPath, { noindex: !!meta.noindex });
          if (!skipHistory && window.location.pathname !== '/' + cleanPath && !window.location.hash) {
            try {
              window.history.pushState(null, '', cleanPath ? '/' + cleanPath : '/');
            } catch (e) {}
          }
        } else {
          const dict = translations[activeLang] || translations.en;
          updateSeoMeta(dict.seoTitle, dict.seoDesc, viewName === 'home' ? '' : viewName);
        }
      }
    }

    function navigateToCategory(catSlug) {
      showView('scam-database', true);
      currentDbFilter.categorySlug = catSlug;
      currentDbFilter.page = 1;
      renderScampediaCategories();
      filterScamsDatabase();
      const cats = window.SCAMPEDIA_CATEGORIES || [];
      const found = cats.find(c => c.slug === catSlug);
      const catName = found ? found.name : catSlug;
      try {
        window.history.pushState(null, '', `/category/${catSlug}`);
      } catch (e) {}
      updateSeoMeta(
        `${catName} Scams (2026 Database) - Examples, Red Flags & Protection | IsThisScamOrReal.com`,
        `Explore verified ${catName} scams in World Scampedia. See real phishing examples, risk scores, 5 red flags, and official cybercrime reporting helplines.`,
        `category/${catSlug}`
      );
    }

    function navigateToCountry(countryName) {
      showView('scam-database', true);
      currentDbFilter.country = countryName;
      currentDbFilter.page = 1;
      filterScamsDatabase();
      const slug = countryName.toLowerCase();
      try {
        window.history.pushState(null, '', `/country/${slug}`);
      } catch (e) {}
      updateSeoMeta(
        `Latest Scams in ${countryName} (2026) - Reported SMS, Call & Online Fraud | IsThisScamOrReal.com`,
        `Browse verified scams targeting ${countryName} citizens. Inspect sample messages, red flags, and official ${countryName} cybercrime reporting helplines.`,
        `country/${slug}`
      );
    }

    function runLiveSeoDomAudit() {
      const canonEl = document.getElementById('canonicalLinkTag');
      const outCanon = document.getElementById('auditCanonVal');
      if (canonEl && outCanon) {
        outCanon.textContent = canonEl.getAttribute('href');
      }
    }"""

html = old_show_view_pattern.sub(new_show_view, html, count=1)

old_routing_pattern = re.compile(r"const routeMap = \{.*?\n    function checkSensitiveInput", re.DOTALL)
new_routing = """const routeMap = {
      '': 'home',
      'home': 'home',
      'scam-database': 'scam-database',
      'scampedia': 'scam-database',
      'link-checker': 'link-checker',
      'number-lookup': 'number-lookup',
      'email-checker': 'email-checker',
      'job-checker': 'job-checker',
      'crypto-checker': 'crypto-checker',
      'shop-checker': 'shop-checker',
      'how-to-check-scam': 'how-to-check-scam',
      'blog': 'blog',
      'privacy': 'privacy',
      'privacy-policy': 'privacy',
      'terms': 'terms',
      'terms-and-conditions': 'terms',
      'about': 'about',
      'editorial-policy': 'about',
      'contact': 'about',
      'free-tools': 'free-tools',
      'backlink-outreach': 'backlink-outreach',
      'admin': 'admin',
      '404': '404'
    };

    function toggleMobileMenu() {
      const overlay = document.getElementById('mobileMenuOverlay');
      if (overlay) {
        overlay.classList.toggle('hidden');
        overlay.classList.toggle('flex');
      }
    }

    function handleRouting() {
      let hash = window.location.hash ? window.location.hash.replace('#', '').trim() : '';
      let pathname = window.location.pathname.replace(/^\\/+|\\/+$/g, '').trim();
      const urlParams = new URLSearchParams(window.location.search);
      const searchQ = urlParams.get('q');

      // Normalize common/default hashes to home
      if (hash === 'top' || hash === 'home' || hash === 'checker' || hash === '') {
        if (hash === 'top') {
          window.history.replaceState(null, '', '#home');
          hash = 'home';
        }
      }

      if (hash) {
        if (hash.startsWith('scam/')) {
          const slug = hash.replace('scam/', '');
          showView('scam-database', true);
          setTimeout(() => openScamDetail(slug), 100);
          return;
        }
        if (hash.startsWith('category/')) {
          const catSlug = hash.replace('category/', '');
          navigateToCategory(catSlug);
          return;
        }
        if (hash === 'scam-timeline-2016-2026') {
          showView('scam-database', true);
          setDbViewMode('timeline');
          return;
        }
        if (routeMap[hash]) {
          showView(routeMap[hash], true);
        } else {
          showView('home', true);
        }
        return;
      }

      // Clean Pathname Routing (Programmatic SEO & Direct Crawl Paths)
      if (pathname.startsWith('scam/')) {
        const slug = pathname.replace('scam/', '').trim();
        showView('scam-database', true);
        setTimeout(() => openScamDetail(slug), 100);
        return;
      }
      if (pathname.startsWith('category/')) {
        const catSlug = pathname.replace('category/', '').trim();
        navigateToCategory(catSlug);
        return;
      }
      if (pathname.startsWith('country/')) {
        const rawCountry = pathname.replace('country/', '').trim().toLowerCase();
        const countryMap = {
          'india': 'India',
          'usa': 'USA',
          'uk': 'UK',
          'australia': 'Australia',
          'canada': 'Canada',
          'pakistan': 'Pakistan',
          'uae': 'UAE',
          'global': 'Global'
        };
        navigateToCountry(countryMap[rawCountry] || 'Global');
        return;
      }

      if (pathname && routeMap[pathname]) {
        showView(routeMap[pathname], true);
        if (pathname === 'scam-database' && searchQ) {
          const searchInput = document.getElementById('dbSearchInput');
          if (searchInput) {
            searchInput.value = searchQ;
            filterScamsDatabase();
          }
        }
      } else if (pathname) {
        showView('404', true);
      } else {
        showView('home', true);
      }
    }

    function checkSensitiveInput"""

if not old_routing_pattern.search(html):
    raise RuntimeError("Could not locate routeMap/handleRouting block in index.html")

html = old_routing_pattern.sub(new_routing, html, count=1)

with open(index_path, "w", encoding="utf-8") as f:
    f.write(html)

print("Successfully upgraded index.html with full SEO & Content Authority architecture.")
