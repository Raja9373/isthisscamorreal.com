/* eslint-disable */
// Local static security intelligence database & 100% client-side URL/domain/scam pattern analyzer
// Used across Homepage (/), /tools/*, /check/*, and build-time static pre-rendering.

(function (root) {
  const KNOWN_LEGIT_DOMAINS = [
    {
      domain: 'public.govdelivery.com',
      owner: 'Granicus govDelivery (Official Government Email & Alert Platform)',
      status: 'official',
      checkSlug: 'public-govdelivery-com',
      note: 'Used by U.S. federal, state, city, and UK public agencies (VA, IRS, SSA, CDC, local councils) to send official subscriber bulletins. Always confirm hyperlinks point to .gov or .gov.uk domains.'
    },
    {
      domain: 'govdelivery.com',
      owner: 'Granicus govDelivery Government Communications',
      status: 'official',
      checkSlug: 'public-govdelivery-com',
      note: 'Legitimate government email dispatch platform. Verify the Reply-To and destination links end in .gov, .mil, or .gov.uk.'
    },
    {
      domain: 'cityofalbany.public.govdelivery.com',
      owner: 'City of Albany (Granicus govDelivery Municipal Portal)',
      status: 'official',
      checkSlug: 'cityofalbany-public-govdelivery-com',
      note: 'Official subscriber bulletin domain for the City of Albany (serving Albany, NY and Albany, CA municipal alerts). Real emails inform residents about city council meetings, local snow emergencies, parking regulations, and community events.'
    },
    {
      domain: 'erstatement.com',
      owner: 'Electronic Statement Delivery Domain (Banks & Credit Unions)',
      status: 'official',
      checkSlug: 'erstatement-com',
      note: 'Used by partner credit unions and regional banks for e-statement availability notices. Legitimate notices direct you to log in via your bank’s own bookmarked portal and never ask for card PINs or full passwords via links.'
    },
    {
      domain: 'mycheckfree.com',
      owner: 'CheckFree / Fiserv Electronic Bill Pay Platform',
      status: 'official',
      checkSlug: 'mycheckfree-com',
      note: 'Long-standing Fiserv electronic bill-payment service used by utilities and lenders. Beware of fake password-reset or payment-failed phishing emails linking to lookalike domains.'
    },
    {
      domain: 'receivecodes.com',
      owner: 'Public Temporary SMS Receiver Website',
      status: 'caution-utility',
      checkSlug: 'receivecodes-com',
      note: 'Public disposable SMS inbox service. While the site itself provides public temporary numbers, anyone on the internet can read incoming codes—never use it for banking, WhatsApp, or private accounts.'
    },
    { domain: 'docusign.net', owner: 'DocuSign Official Notification Domain', status: 'official', checkSlug: 'noreply-docusign', note: 'Genuine DocuSign signing alerts originate from @docusign.net or @docusign.com, though scammers heavily spoof display names.' },
    { domain: 'docusign.com', owner: 'DocuSign Inc.', status: 'official', checkSlug: 'noreply-docusign', note: 'Official DocuSign portal. Verify the unique security code directly at docusign.com.' },
    { domain: 'usps.com', owner: 'United States Postal Service', status: 'official', checkSlug: 'usps-tracking-sms', note: 'Official USPS website. Real USPS alerts never demand redelivery fees on .top/.xyz or non-usps.com links.' },
    { domain: 'indiapost.gov.in', owner: 'Department of Posts, Government of India', status: 'official', checkSlug: 'india-post-tracking-sms', note: 'Official India Post portal. India Post never sends random mobile numbers asking for Rs 25-1999 customs fees.' },
    { domain: 'amazon.com', owner: 'Amazon.com, Inc.', status: 'official', checkSlug: 'amazon-account-alert', note: 'Official Amazon shopping domain.' },
    { domain: 'amazon.in', owner: 'Amazon India', status: 'official', checkSlug: 'amazon-account-alert', note: 'Official Amazon India domain.' },
    { domain: 'amazon.co.uk', owner: 'Amazon UK', status: 'official', checkSlug: 'amazon-account-alert', note: 'Official Amazon UK domain.' },
    { domain: 'paypal.com', owner: 'PayPal Holdings, Inc.', status: 'official', checkSlug: 'paypal-service-email', note: 'Official PayPal website. Real service@paypal.com alerts still require checking your PayPal app directly because scammers abuse real PayPal Money Request invoices.' },
    { domain: 'irs.gov', owner: 'Internal Revenue Service (USA)', status: 'official', checkSlug: 'irs-tax-notice-scam', note: 'Official U.S. IRS website. The IRS initiates contact via physical postal mail, never threatening arrest calls or SMS payment links.' },
    { domain: 'fedex.com', owner: 'FedEx Corporation', status: 'official', checkSlug: 'fedex-dhl-customs-fee', note: 'Official FedEx tracking portal.' },
    { domain: 'dhl.com', owner: 'DHL Express', status: 'official', checkSlug: 'fedex-dhl-customs-fee', note: 'Official DHL Express portal.' },
    { domain: 'apple.com', owner: 'Apple Inc.', status: 'official', checkSlug: 'apple-id-icloud-suspension', note: 'Official Apple website.' },
    { domain: 'icloud.com', owner: 'Apple iCloud', status: 'official', checkSlug: 'apple-id-icloud-suspension', note: 'Official Apple iCloud domain.' },
    { domain: 'microsoft.com', owner: 'Microsoft Corporation', status: 'official', checkSlug: 'microsoft-security-alert', note: 'Official Microsoft domain (accountprotection.microsoft.com is genuine for account alerts).' },
    { domain: 'netflix.com', owner: 'Netflix, Inc.', status: 'official', checkSlug: 'netflix-billing-update', note: 'Official Netflix streaming and billing portal.' },
    { domain: 'sbi.co.in', owner: 'State Bank of India', status: 'official', checkSlug: 'bank-kyc-update-sms', note: 'Official State Bank of India corporate website.' },
    { domain: 'onlinesbi.sbi', owner: 'State Bank of India Internet Banking', status: 'official', checkSlug: 'bank-kyc-update-sms', note: 'Official SBI netbanking portal.' },
    { domain: 'hdfcbank.com', owner: 'HDFC Bank', status: 'official', checkSlug: 'bank-kyc-update-sms', note: 'Official HDFC Bank website.' },
    { domain: 'icicibank.com', owner: 'ICICI Bank', status: 'official', checkSlug: 'bank-kyc-update-sms', note: 'Official ICICI Bank website.' },
    { domain: 'chase.com', owner: 'JPMorgan Chase Bank', status: 'official', checkSlug: 'bank-kyc-update-sms', note: 'Official Chase Bank website.' },
    { domain: 'bankofamerica.com', owner: 'Bank of America', status: 'official', checkSlug: 'bank-kyc-update-sms', note: 'Official Bank of America website.' },
    { domain: 'hmrc.gov.uk', owner: 'HM Revenue and Customs (UK)', status: 'official', note: 'Official UK tax authority.' },
    { domain: 'gov.uk', owner: 'UK Government Digital Services', status: 'official', note: 'Official UK Government domain.' },
    { domain: 'canada.ca', owner: 'Government of Canada', status: 'official', note: 'Official Canadian federal government domain.' },
    { domain: 'scamwatch.gov.au', owner: 'ACCC Scamwatch Australia', status: 'official', note: 'Official Australian Government anti-scam portal.' },
    { domain: 'cybercrime.gov.in', owner: 'I4C National Cybercrime Reporting Portal (India)', status: 'official', note: 'Official Ministry of Home Affairs India cybercrime reporting portal.' },
    { domain: 'ftc.gov', owner: 'U.S. Federal Trade Commission', status: 'official', note: 'Official U.S. consumer protection agency.' },
    { domain: 'ic3.gov', owner: 'FBI Internet Crime Complaint Center', status: 'official', note: 'Official FBI cybercrime reporting portal.' },
    { domain: 'instagram.com', owner: 'Meta Instagram', status: 'official', checkSlug: 'instagram-verified-copyright-dm', note: 'Official Instagram platform. Meta never sends copyright takedown appeals via third-party forms or WhatsApp.' },
    { domain: 'whatsapp.com', owner: 'Meta WhatsApp', status: 'official', checkSlug: 'whatsapp-job-offer-scam', note: 'Official WhatsApp website.' },
    { domain: 'telegram.org', owner: 'Telegram Messenger', status: 'official', checkSlug: 'telegram-prepaid-task-scam', note: 'Official Telegram domain. Be cautious of unsolicited investment/task channels.' },
    { domain: 'coinbase.com', owner: 'Coinbase Global, Inc.', status: 'official', note: 'Official Coinbase exchange domain.' },
    { domain: 'binance.com', owner: 'Binance Exchange', status: 'official', note: 'Official Binance domain.' },
    { domain: 'google.com', owner: 'Google LLC', status: 'official', note: 'Official Google domain.' },
    { domain: 'isthisscamorreal.com', owner: 'IsThisScamOrReal.com', status: 'official', note: 'This free client-side scam & legitimacy verification platform.' }
  ];

  const HIGH_RISK_TLDS = [
    '.top', '.xyz', '.cfd', '.icu', '.buzz', '.tk', '.ml', '.ga', '.cf', '.gq',
    '.click', '.loan', '.work', '.vip', '.club', '.support', '.monster', '.rest', '.cam', '.sbs', '.shop'
  ];

  const SHORTENER_DOMAINS = [
    'bit.ly', 'tinyurl.com', 't.co', 'rb.gy', 'is.gd', 'shorturl.at', 'cutt.ly', 'ow.ly', 'goo.gl', 'tiny.cc', 'rebrand.ly'
  ];

  const BRAND_IMPERSONATION_RULES = [
    { brand: 'PayPal', tokens: ['paypal', 'paypa1', 'paypai'], official: ['paypal.com'], checkSlug: 'paypal-service-email' },
    { brand: 'Amazon', tokens: ['amazon', 'amaz0n', 'amzon'], official: ['amazon.com', 'amazon.in', 'amazon.co.uk', 'amazon.ca', 'amazon.com.au', 'amazon.de'], checkSlug: 'amazon-account-alert' },
    { brand: 'USPS', tokens: ['usps'], official: ['usps.com'], checkSlug: 'usps-tracking-sms' },
    { brand: 'India Post', tokens: ['indiapost', 'india-post'], official: ['indiapost.gov.in'], checkSlug: 'india-post-tracking-sms' },
    { brand: 'DocuSign', tokens: ['docusign', 'd0cusign'], official: ['docusign.com', 'docusign.net'], checkSlug: 'noreply-docusign' },
    { brand: 'govDelivery', tokens: ['govdelivery'], official: ['govdelivery.com', 'public.govdelivery.com'], checkSlug: 'public-govdelivery-com' },
    { brand: 'erstatement', tokens: ['erstatement'], official: ['erstatement.com'], checkSlug: 'erstatement-com' },
    { brand: 'MyCheckFree', tokens: ['mycheckfree', 'checkfree'], official: ['mycheckfree.com', 'checkfreeweb.com'], checkSlug: 'mycheckfree-com' },
    { brand: 'FedEx', tokens: ['fedex'], official: ['fedex.com'], checkSlug: 'fedex-dhl-customs-fee' },
    { brand: 'DHL', tokens: ['dhl'], official: ['dhl.com'], checkSlug: 'fedex-dhl-customs-fee' },
    { brand: 'Apple / iCloud', tokens: ['appleid', 'icloud', 'app1e'], official: ['apple.com', 'icloud.com'], checkSlug: 'apple-id-icloud-suspension' },
    { brand: 'Microsoft', tokens: ['microsoft', 'micr0soft'], official: ['microsoft.com', 'live.com', 'office.com'], checkSlug: 'microsoft-security-alert' },
    { brand: 'Netflix', tokens: ['netflix', 'netf1ix'], official: ['netflix.com'], checkSlug: 'netflix-billing-update' },
    { brand: 'State Bank of India (SBI)', tokens: ['sbi-kyc', 'sbi-update', 'onlinesbi-'], official: ['sbi.co.in', 'onlinesbi.sbi'], checkSlug: 'bank-kyc-update-sms' },
    { brand: 'HDFC Bank', tokens: ['hdfc'], official: ['hdfcbank.com'], checkSlug: 'bank-kyc-update-sms' },
    { brand: 'ICICI Bank', tokens: ['icici'], official: ['icicibank.com'], checkSlug: 'bank-kyc-update-sms' },
    { brand: 'IRS', tokens: ['irs-'], official: ['irs.gov'], checkSlug: 'irs-tax-notice-scam' },
    { brand: 'HMRC', tokens: ['hmrc'], official: ['hmrc.gov.uk'], checkSlug: '' },
    { brand: 'Toll / SunPass / E-ZPass / Linkt', tokens: ['sunpass', 'ezpass', 'linkt', 'salik', 'fastag'], official: ['sunpass.com', 'ezpassny.com', 'linkt.com.au', 'salik.ae'], checkSlug: 'toll-road-unpaid-text' },
    { brand: 'Instagram', tokens: ['instagram', 'instagrarn'], official: ['instagram.com'], checkSlug: 'instagram-verified-copyright-dm' },
    { brand: 'Coinbase / Binance', tokens: ['coinbase', 'binance', 'c0inbase'], official: ['coinbase.com', 'binance.com'], checkSlug: '' }
  ];

  const TOOLS_HUB_PAGES = [
    {
      slug: 'website-legitimacy-checker',
      title: 'Free Website Legitimacy Checker: Is This Site Safe or a Scam? | IsThisScamOrReal.com',
      h1: 'Free Website Legitimacy Checker: Is This Site Safe or a Scam?',
      metaDesc: 'Check if any website URL or online store is legit or a phishing scam in seconds. Inspect domain TLD risk, HTTPS, lookalike spoofing, and verified domain matches free.',
      badge: 'FREE WEBSITE & URL ANALYZER • 100% CLIENT-SIDE',
      mode: 'link',
      inputLabel: 'Paste Website URL or Domain Name to Check:',
      inputPlaceholder: 'e.g. https://public.govdelivery.com or https://sbi-update-verify.top',
      sampleTest: 'https://sbi-update-verify.top/login-kyc',
      verdictSummary: [
        'Verifies HTTPS encryption, IP-only URLs, credential obfuscation (@ redirects), and punycode spoofing.',
        'Cross-checks root domain against verified official banking, postal, and government platforms.',
        'Flags disposable high-abuse TLDs (.top, .xyz, .cfd, .icu) and hidden URL shorteners (bit.ly, tinyurl).',
        '100% private in-browser inspection — zero external tracking or third-party API keys.'
      ],
      educationalSections: [
        {
          heading: 'How to Tell If a Website Is Legit or a Scam Before Entering Card Details',
          body: 'Look past the padlock icon: modern phishing websites almost always have free HTTPS certificates. Focus instead on the exact registrable root domain immediately before the first single slash (/), inspect whether digits replace letters (such as amaz0n or paypa1), and check whether a brand name is trapped inside a subdomain or hyphenated wrapper like bank-support-verify.top.'
        },
        {
          heading: 'Official Domains vs. Lookalike Phishing Spoofs',
          body: 'Legitimate services may use dedicated partner domains such as public.govdelivery.com for government bulletins or erstatement.com for bank e-statements. Never accuse a site solely because a name looks unfamiliar—always inspect the exact registered domain and confirm directly through your provider’s bookmarked homepage.'
        }
      ],
      faqs: [
        { q: 'Does a green padlock or HTTPS mean a website is legit?', a: 'No. HTTPS only encrypts traffic between your browser and the server—scammers routinely obtain free SSL certificates for phishing sites. Always inspect the exact root domain name.' },
        { q: 'How does this Website Legitimacy Checker work without an API?', a: 'It runs a deterministic client-side parser inside your browser to extract domains, test typosquatting rules against major brands, check high-risk TLDs, inspect URL obfuscation, and cross-reference known legitimate vs. scam infrastructure.' },
        { q: 'Why do scam websites frequently end in .top, .xyz, or .cfd?', a: 'Disposable top-level domains cost only pennies to register in bulk, allowing smishing and fake-shop syndicates to spin up thousands of fresh domains daily as older ones get blocked.' },
        { q: 'What should I do if I entered my card details on a fake website?', a: 'Freeze your debit/credit card immediately inside your bank mobile app, call your bank 24x7 fraud hotline, and file a report at FTC ReportFraud (USA), Action Fraud (UK), or 1930 / cybercrime.gov.in (India).' }
      ],
      relatedLinks: [
        { href: '/tools/phishing-email-sms-checker', label: '📧 Phishing Email & SMS Detector' },
        { href: '/tools/app-legitimacy-checker', label: '📱 App Legitimacy Checker' },
        { href: '/check/public-govdelivery-com', label: '🏛️ Is public.govdelivery.com Legit?' },
        { href: '/check/erstatement-com', label: '🏦 Is erstatement.com Legit or Fake?' },
        { href: '/check/mycheckfree-com', label: '💳 Is MyCheckFree Legit or Hacked?' },
        { href: '/scam-alerts', label: '🚨 Global Scam Alerts & Portals' }
      ]
    },
    {
      slug: 'phishing-email-sms-checker',
      title: 'Free Phishing Email & Suspicious Text Message Scam Detector | IsThisScamOrReal.com',
      h1: 'Free Phishing Email & Suspicious Text Message Scam Detector',
      metaDesc: 'Paste any suspicious SMS, WhatsApp text, or email sender to spot phishing links, spoofed headers, customs fee traps, and account-closure scams instantly.',
      badge: 'EMAIL & SMISHING DETECTOR • INSTANT RED FLAGS',
      mode: 'message',
      inputLabel: 'Paste Email Sender, Subject, SMS, or WhatsApp Text:',
      inputPlaceholder: 'e.g. From: support@amaz0n-billing.xyz — Your account will be suspended in 24 hours unless you verify...',
      sampleTest: 'URGENT: USPS parcel detained at customs. Pay $2.99 release fee now at https://usps-redelivery-fee.top',
      verdictSummary: [
        'Detects manufactured panic triggers (24-hour suspension, electricity disconnection, warrant threats).',
        'Spots spoofed email sender domains vs. genuine providers like @docusign.net or @paypal.com.',
        'Flags upfront customs fees, toll smishing links, and requests for OTPs, PINs, or SSNs.',
        'Analyzes embedded links automatically for typosquatting and disposable TLDs.'
      ],
      educationalSections: [
        {
          heading: 'Spotting Spoofed Email Headers & Smishing Texts in 10 Seconds',
          body: 'Attackers rely on urgent fear ("Your account is suspended", "Overdue toll fine due by midnight") so victims tap links without checking the sender address. Tap the sender display name to reveal the real domain after the @ sign—or inspect SMS links for domains other than official .gov, usps.com, or your bank’s primary URL.'
        },
        {
          heading: 'Beware of Legitimate Platform Abuse (PayPal & DocuSign)',
          body: 'Some scam emails arrive from genuine servers (such as PayPal Money Requests or DocuSign envelopes) because criminals create free sender accounts and write fake invoice text inside the message body. Always log in via your saved bookmark rather than calling phone numbers printed inside an email.'
        }
      ],
      faqs: [
        { q: 'How do I check if an email sender address is real or spoofed?', a: 'Expand the sender header to view the actual email domain after @. Verify it matches the company’s official root domain exactly (e.g., paypal.com, not paypal-verify-support.com) and check whether the email demands urgent action.' },
        { q: 'Why did a scam SMS come from an email address or +62/+92/+84 number?', a: 'Mass smishing kits route messages through cheap VoIP gateways or hijacked international WhatsApp accounts to bypass local telecom spam filters.' },
        { q: 'Can clicking a phishing link infect my phone automatically?', a: 'Simply opening a link in an updated mobile browser rarely installs malware by itself—the danger occurs when you enter passwords/OTPs on the page or download an .apk/.exe file.' },
        { q: 'Where should I forward phishing texts and emails?', a: 'Forward scam SMS messages to 7726 (SPAM) in the US, UK, Canada, and Australia, or report headers on Chakshu (Sanchar Saathi) in India and reportphishing@apwg.org globally.' }
      ],
      relatedLinks: [
        { href: '/tools/website-legitimacy-checker', label: '🌐 Website Legitimacy Checker' },
        { href: '/check/noreply-docusign', label: '✍️ Is DocuSign Email Legit or Phishing?' },
        { href: '/check/usps-tracking-sms', label: '📦 Is USPS Tracking SMS Real?' },
        { href: '/check/paypal-service-email', label: '💸 Is service@paypal.com Spoofed?' },
        { href: '/check/erstatement-com', label: '🏦 Is erstatement.com Fake?' },
        { href: '/check/amazon-account-alert', label: '🛒 Amazon Account Locked Alert Check' }
      ]
    },
    {
      slug: 'app-legitimacy-checker',
      title: 'Is This App Legit or Fake? Mobile App Safety & Red-Flag Checker | IsThisScamOrReal.com',
      h1: 'Is This App Legit or Fake? Mobile App Safety & Red-Flag Checker',
      metaDesc: 'Check if a mobile app, loan APK, crypto wallet, or task-earning app is legit or a scam. Inspect sideloading risks, permissions abuse, and clone app red flags.',
      badge: 'MOBILE APP SAFETY CHECKER • APK & CLONE GUARD',
      mode: 'app',
      inputLabel: 'Paste App Name, Download Link, Play/App Store URL, or Pitch Message:',
      inputPlaceholder: 'e.g. Download SBI-KYC-Update.apk or Quantum AI VIP Trader app via link...',
      sampleTest: 'Download our customer support Bank-KYC-Update.apk and share AnyDesk code to refund your money.',
      verdictSummary: [
        'Immediately flags sideloaded Android .apk files sent over WhatsApp, Telegram, or SMS.',
        'Detects remote-access abuse apps (AnyDesk, TeamViewer, QuickSupport) pushed by fake tech/bank callers.',
        'Checks app download URLs for fake store clones and suspicious third-party hosting domains.',
        'Identifies predatory loan app extortion and rigged crypto/task-earning dashboard apps.'
      ],
      educationalSections: [
        {
          heading: '5 Rules to Verify If Any Mobile App Is Legit or Dangerous',
          body: 'Never install an Android .apk or iOS enterprise configuration profile sent through WhatsApp or Telegram—genuine banks, utilities, and courier companies publish exclusively on Google Play Store and Apple App Store. Before installing any app from an official store, check the developer legal name (avoid lookalike individual Gmail developers), inspect recent 1-star reviews mentioning locked withdrawals or blackmail, and reject apps demanding Accessibility Service, Contacts, or SMS read access when they do not need them.'
        },
        {
          heading: 'Fake Crypto, Loan & Remote-Control Trap Apps',
          body: 'Two major 2026 mobile threats dominate reports: (1) Fake investment and task apps hosted outside app stores that fabricate rising profits until you deposit thousands; and (2) Legitimate remote desktop utilities like AnyDesk or RustDesk that scammers trick victims into installing so they can watch OTPs and drain banking apps live.'
        }
      ],
      faqs: [
        { q: 'How can I tell if an app on Google Play or Apple App Store is legit?', a: 'Verify the publisher/developer name matches the real company’s official website, check total download history and independent reviews, and verify the app link from the company’s genuine homepage rather than an ad.' },
        { q: 'Are .apk files sent on WhatsApp for electricity bills or bank KYC ever real?', a: 'Never. Any .apk file sent via WhatsApp or SMS claiming to be an electricity bill, traffic challan, courier tracking, or bank KYC update is OTP-stealing malware.' },
        { q: 'Why do scammers ask me to install AnyDesk or TeamViewer?', a: 'Remote desktop apps let fraudsters view your phone screen in real time, steal banking passwords and OTPs, or silently initiate UPI/wire transfers while you stay on the phone.' },
        { q: 'What should I do if I installed a suspicious app?', a: 'Turn off mobile data/Wi-Fi immediately, uninstall the app, revoke Device Admin / Accessibility permissions in phone settings, freeze bank cards, and run a malware scan or factory reset if banking OTPs were exposed.' }
      ],
      relatedLinks: [
        { href: '/tools/website-legitimacy-checker', label: '🌐 Website Legitimacy Checker' },
        { href: '/tools/crypto-investment-scam-checker', label: '🪙 Crypto & Task-Scam Checker' },
        { href: '/check/bank-kyc-update-sms', label: '🏦 Bank KYC & APK Link Guide' },
        { href: '/check/telegram-prepaid-task-scam', label: '💼 Telegram Task App Scam' },
        { href: '/check/geek-squad-mcafee-invoice', label: '💻 Fake Tech Support & Remote Apps' },
        { href: '/report-scam', label: '🚨 Report a Fake App Worldwide' }
      ]
    },
    {
      slug: 'crypto-investment-scam-checker',
      title: 'Crypto, Trading & Task-Scam Website Checker (2026 Red Flags) | IsThisScamOrReal.com',
      h1: 'Crypto, Trading & Task-Scam Website Checker (2026 Red Flags)',
      metaDesc: 'Check crypto trading platforms, VIP WhatsApp/Telegram signal groups, wallet links, and prepaid merchant task websites for pig-butchering and Ponzi scam signs.',
      badge: 'CRYPTO & TASK-SCAM DETECTOR • 2026 RISK CHECK',
      mode: 'crypto',
      inputLabel: 'Paste Crypto Platform URL, Pitch, Token Offer, or Task Group Message:',
      inputPlaceholder: 'e.g. Join VIP AI Quant Trading group, guaranteed 300% profit or prepaid Telegram merchant task...',
      sampleTest: 'Join our VIP Crypto Signals Telegram group. Guaranteed 30% weekly returns using AI quant bot.',
      verdictSummary: [
        'Flags unrealistic guaranteed-profit promises ("100% win rate", "daily ROI", "AI quant bot").',
        'Detects Pig Butchering (Sha Zhu Pan) fake trading portals and "withdrawal tax/unlock fee" traps.',
        'Identifies Telegram prepaid task scams masquerading as remote brand-promotion or crypto-staking jobs.',
        'Checks domains for unverified .top/.vip/.xyz exchanges masquerading as Coinbase, Binance, or OKX.'
      ],
      educationalSections: [
        {
          heading: 'How Crypto Pig Butchering & Withdrawal-Tax Scams Trap Victims',
          body: 'Victims meet a friendly contact on dating apps, WhatsApp, or LinkedIn who introduces an "insider" gold or crypto trading app. Small initial test withdrawals ($20–$200) succeed to build trust. Once the victim deposits serious savings, the rigged site displays fake 3x–10x profits—then blocks withdrawals forever until the user pays bogus "20% tax fees", "AML compliance deposits", or "VIP upgrade fees".'
        },
        {
          heading: 'Prepaid Task Scams: Same Syndicate, New Bait',
          body: 'Telegram and WhatsApp task scams pay a tiny genuine transfer for liking videos or reviewing hotels, then require users to deposit USDT or bank transfers into "prepaid merchant combo tasks" to unlock their frozen balance. No real employer makes workers deposit their own money to receive wages.'
        }
      ],
      faqs: [
        { q: 'Can any crypto trading bot or VIP group guarantee daily profits?', a: 'No. Cryptocurrency and forex markets carry volatility and risk. Any platform, mentor, or Telegram/WhatsApp group promising guaranteed daily or weekly profits is fraudulent.' },
        { q: 'Why does a trading platform ask for an upfront tax or AML fee before I can withdraw?', a: 'Legitimate exchanges deduct small trading/network fees directly from your balance—they never demand fresh external wire or crypto deposits to "unlock" a withdrawal. That demand confirms it is a Pig Butchering scam.' },
        { q: 'Are "crypto recovery experts" on Instagram, Reddit, or Telegram real?', a: 'No. Blockchain transactions cannot be reversed by third-party hackers. So-called recovery agents are secondary scammers who steal another upfront fee from previous victims.' },
        { q: 'How do I report crypto or task-scam fraud?', a: 'Save wallet addresses, transaction hashes (TXID), chat screenshots, and URLs, then file immediately with FBI IC3 (ic3.gov), FTC ReportFraud, India 1930 / cybercrime.gov.in, or Action Fraud UK.' }
      ],
      relatedLinks: [
        { href: '/tools/website-legitimacy-checker', label: '🌐 Website Legitimacy Checker' },
        { href: '/tools/app-legitimacy-checker', label: '📱 Fake Trading App Checker' },
        { href: '/check/telegram-prepaid-task-scam', label: '💼 Telegram Prepaid Task Scam' },
        { href: '/check/whatsapp-job-offer-scam', label: '📲 WhatsApp Recruiter Job Scam' },
        { href: '/category/investment-crypto', label: '🪙 All Investment & Crypto Scams' },
        { href: '/report-scam', label: '🚨 Report Crypto Fraud Portals' }
      ]
    }
  ];

  const DOMAIN_CHECK_GUIDES = [
    {
      slug: 'public-govdelivery-com',
      targetQuery: 'public.govdelivery.com legit',
      title: 'Is public.govdelivery.com Legit or a Scam? (2026 Verdict + Fake Email Warning) | IsThisScamOrReal.com',
      h1: 'Is public.govdelivery.com Legit or a Scam? (2026 Verdict + Fake Email Warning)',
      metaDesc: 'VERDICT: LEGIT. public.govdelivery.com is an authentic Granicus government email platform used by the IRS, VA, and CDC. Learn how to verify sender headers and spot fake email warnings.',
      entityName: 'public.govdelivery.com',
      officialDomains: ['public.govdelivery.com', 'govdelivery.com', '*.govdelivery.com'],
      verdictBadge: 'VERIFIED OFFICIAL PLATFORM',
      verdictClass: 'emerald',
      verdictSummary: 'Yes — public.govdelivery.com is a legitimate, widely used government communication domain operated by Granicus (govDelivery). Thousands of U.S. federal, state, municipal agencies (including the IRS, VA, SSA, CDC, USCIS) and UK public councils use it to send official email updates and newsletters to subscribers.',
      checklist: [
        'Official Sender Domain: Genuine alerts end cleanly with @public.govdelivery.com or @service.govdelivery.com (always check after the @ symbol).',
        'Destination Links: Genuine links inside a govDelivery bulletin open official .gov, .mil, or .gov.uk pages—or redirect through links.govdelivery.com.',
        'Never Asks for Sensitive Codes: Government bulletins via govDelivery announce policy updates, deadlines, or weather/benefit news—they do not demand gift cards, wire transfers, or card PINs.',
        'Watch for Lookalikes: Scammers sometimes register deceptive domains like govdelivery-tax-claim.xyz or public-govdelivery-support.top.'
      ],
      howToVerify: 'Expand the email header in Gmail, Outlook, or Apple Mail to confirm the actual "From" address ends in public.govdelivery.com (not just the display name). Next, hover over any button or link before clicking: authentic bulletins direct you to the agency’s official .gov or .gov.uk domain. When in doubt, open a fresh browser tab and type the government agency website manually.',
      redFlags: [
        'Display name says "GovDelivery IRS Notice" but actual email domain is @gmail.com or @govdelivery-alert.xyz.',
        'Email threatens arrest within hours unless you pay via Zelle, crypto, or gift cards.',
        'Attachments include .zip, .html, or .exe/.apk files requesting macros or login credentials.'
      ],
      whatToDo: [
        'If it is an agency newsletter you subscribed to and links go to .gov/.gov.uk, it is safe to read.',
        'If the sender domain does not end cleanly in govdelivery.com, delete it and report as phishing.',
        'To unsubscribe from legitimate bulletins, use the manage-preferences link pointing to public.govdelivery.com.'
      ],
      sampleToTest: 'From: updates@public.govdelivery.com — Monthly agency newsletter. View notice at https://www.irs.gov/',
      faqs: [
        { q: 'Is public.govdelivery.com a real government website?', a: 'It is a real third-party SaaS email platform (Granicus govDelivery) contracted by thousands of U.S. and UK public-sector agencies to deliver official email bulletins and alerts.' },
        { q: 'Why did I get an email from public.govdelivery.com instead of a .gov address?', a: 'Government agencies outsource high-volume subscriber newsletters to govDelivery so millions of alert emails pass SPF/DKIM authentication reliably without triggering carrier blocks.' },
        { q: 'Can scammers spoof public.govdelivery.com?', a: 'Fraudsters cannot send authenticated emails from @public.govdelivery.com, but they can forge the visible Display Name while hiding a unrelated address or create lookalike domains like govdelivery-verify.top.' },
        { q: 'How do I safely verify a benefit or tax notice sent via govDelivery?', a: 'Close the email and log directly into your official .gov account (such as IRS.gov, SSA.gov, or VA.gov) using a fresh browser tab rather than clicking email login links.' }
      ],
      relatedSlugs: [
        '/check/cityofalbany-public-govdelivery-com',
        '/check/irs-tax-notice-scam',
        '/check/erstatement-com',
        '/check/mycheckfree-com',
        '/tools/phishing-email-sms-checker',
        '/tools/website-legitimacy-checker'
      ]
    },
    {
      slug: 'cityofalbany-public-govdelivery-com',
      targetQuery: 'cityofalbany.public.govdelivery.com legit',
      title: 'Is cityofalbany.public.govdelivery.com Legit or a Scam? (2026 Safety Check & Official City Alerts) | IsThisScamOrReal.com',
      h1: 'Is cityofalbany.public.govdelivery.com Legit or a Scam? (2026 Safety Check & Official City Alerts)',
      metaDesc: 'VERDICT: LEGIT. cityofalbany.public.govdelivery.com is an authentic Granicus municipal email domain used by the City of Albany for official city alerts, parking, and council news.',
      entityName: 'cityofalbany.public.govdelivery.com',
      officialDomains: ['cityofalbany.public.govdelivery.com', 'public.govdelivery.com', 'albanyny.gov', 'albanyca.org'],
      verdictBadge: 'VERIFIED OFFICIAL MUNICIPAL DOMAIN',
      verdictClass: 'emerald',
      verdictSummary: 'Yes — cityofalbany.public.govdelivery.com is a verified, authentic government communications subdomain hosted on Granicus govDelivery for the City of Albany. Municipal departments use it to distribute official public notices, parking rules, trash schedules, snow emergencies, and city council agendas to subscribed residents.',
      checklist: [
        'Official Subdomain Structure: Ends strictly in .public.govdelivery.com (specifically cityofalbany.public.govdelivery.com), which is secured by Granicus for municipal governments.',
        'Destination Links: Authentic municipal alerts point back to official city portals such as albanyny.gov (Albany, New York) or albanyca.org (Albany, California).',
        'No Upfront Fines or Gift Card Demands: Official city emails announce civic updates, public hearings, and local advisories — they never demand payments via Zelle, Bitcoin, or gift cards.',
        'Beware of Spoofed Impersonators: Watch out for deceptive lookalikes like cityofalbany-tax-pay.top or albany-govdelivery-refund.xyz.'
      ],
      howToVerify: 'Inspect the sender email address in your mail client: authentic bulletins originate from cityofalbany@public.govdelivery.com or official city subdomains with valid SPF/DKIM verification from Granicus. Hover over links before clicking to confirm they lead to legitimate municipal sites (.gov or .org). When in doubt about city fees or parking citations, visit albanyny.gov or albanyca.org directly.',
      redFlags: [
        'Email threatens immediate arrest by police or water shutoff within 2 hours unless you pay through a non-city link.',
        'Demands payment for overdue parking tickets or property taxes using prepaid gift cards, cryptocurrency, or wire transfer.',
        'Sender email address hides a free webmail address (such as @gmail.com or @outlook.com) while pretending to be City of Albany.'
      ],
      whatToDo: [
        'If you subscribed to City of Albany notices and links lead to official city websites, the bulletin is authentic and safe to read.',
        'Never enter payment details or passwords on links received in unexpected threatening emails.',
        'Manage your email delivery preferences safely at cityofalbany.public.govdelivery.com/subscriber/new or unsubscribe directly via the official footer link.'
      ],
      sampleToTest: 'From: cityofalbany@public.govdelivery.com — City of Albany Snow Emergency Parking Regulations and Advisory Notice.',
      faqs: [
        { q: 'Is cityofalbany.public.govdelivery.com a real government website?', a: 'Yes. It is an official municipal messaging portal provided by Granicus govDelivery to the City of Albany for delivering authenticated subscriber updates and emergency city alerts.' },
        { q: 'Which City of Albany uses this email service?', a: 'Both the City of Albany, New York (albanyny.gov) and the City of Albany, California (albanyca.org) utilize Granicus govDelivery to manage public communication and notify residents.' },
        { q: 'Can a scammer send emails from cityofalbany.public.govdelivery.com?', a: 'Scammers cannot forge authenticated SPF/DKIM emails from the real govDelivery domain, but they can forge the visible display name. Always check the actual sender domain address.' },
        { q: 'What should I do if an email asks for parking fine payments or tax bills?', a: 'Do not click email payment links. Navigate independently to the city\'s official portal (e.g. albanyny.gov) and pay directly through the city\'s secure treasury department.' }
      ],
      relatedSlugs: [
        '/check/public-govdelivery-com',
        '/check/irs-tax-notice-scam',
        '/check/erstatement-com',
        '/tools/website-legitimacy-checker',
        '/tools/phishing-email-sms-checker',
        '/scam-alerts'
      ]
    },
    {
      slug: 'erstatement-com',
      targetQuery: 'erstatement.com fake',
      title: 'Is erstatement.com Fake or Legit? Safety Check, Red Flags & Official Verification | IsThisScamOrReal.com',
      h1: 'Is erstatement.com Fake or Legit? Safety Check, Red Flags & Official Verification',
      metaDesc: 'VERDICT: LEGIT. erstatement.com is an authentic e-statement notification domain for credit unions. Verify sender headers, avoid statement phishing, and verify safely.',
      entityName: 'erstatement.com',
      officialDomains: ['erstatement.com'],
      verdictBadge: 'LEGITIMATE BANKING NOTICE DOMAIN',
      verdictClass: 'emerald',
      verdictSummary: 'erstatement.com is an established electronic statement notification domain historically used by financial institutions and credit unions to notify members when monthly statements are ready. However, because statement-ready emails are a favorite lure for phishers, you should always verify the email header and log in directly through your bank’s official app or bookmarked URL.',
      checklist: [
        'Inspect Exact Spelling: Verify the domain is spelled e-r-s-t-a-t-e-m-e-n-t.com, not lookalikes such as erstatemnt.com, e-statement-alert.top, or erstatements-verify.xyz.',
        'No Attachments or OTP Demands: Real e-statement notices simply alert you that a PDF is ready inside your secure online banking portal.',
        'Log In Directly: Never click login links inside an unexpected statement email—open your bank’s official app or type its URL manually.',
        'Check Your Institution Name: Confirm the email references the exact bank or credit union where you hold an open account.'
      ],
      howToVerify: 'Open your email details and inspect the sender address and Reply-To header. Genuine financial institutions authenticate statement alerts with SPF and DKIM. Even when an email genuinely originates from erstatement.com, the safest cybersecurity habit is to open your banking app independently to view your monthly statement.',
      redFlags: [
        'Email references a bank or credit card you have never owned.',
        'Link inside the email redirects to a non-bank URL asking for your SSN, ATM PIN, or debit card CVV.',
        'Message attaches a suspicious .html or .zip "statement" file to open in your browser.'
      ],
      whatToDo: [
        'Do not click links inside unexpected financial statement emails—verify directly in your banking app.',
        'If the message uses lookalike spelling or asks for credentials via attachment, delete it immediately.',
        'Use our free Phishing Email Checker below if you want to inspect the sender domain and text.'
      ],
      sampleToTest: 'Your monthly electronic statement is ready. Do not click external links—sign in via your bank app.',
      faqs: [
        { q: 'Why does my credit union statement alert mention erstatement.com?', a: 'Many regional banks and credit unions use specialized statement-rendering vendors like erstatement.com to send automated monthly statement readiness alerts.' },
        { q: 'Is erstatement.com safe if I receive an email from a bank I do not recognize?', a: 'No. If you do not hold an account with the named credit union, or if the link leads to a strange credential-harvesting site, treat it as phishing or a misdirected alert and never click links.' },
        { q: 'Will a genuine e-statement email ever attach an HTML login form?', a: 'No. HTML file attachments pretending to be bank statements are a classic credential-harvesting phishing tactic.' },
        { q: 'How can I check a suspicious statement link before clicking?', a: 'Copy the link address without opening it and paste it into our Website Legitimacy Checker to inspect the real destination domain and TLD.' }
      ],
      relatedSlugs: [
        '/check/mycheckfree-com',
        '/check/public-govdelivery-com',
        '/check/bank-kyc-update-sms',
        '/check/paypal-service-email',
        '/tools/phishing-email-sms-checker',
        '/tools/website-legitimacy-checker'
      ]
    },
    {
      slug: 'receivecodes-com',
      targetQuery: 'receivecodes.com legit',
      title: 'Is receivecodes.com Legit or Safe? Temporary SMS Verification Risks Explained | IsThisScamOrReal.com',
      h1: 'Is receivecodes.com Legit or Safe? Temporary SMS Verification Risks Explained',
      metaDesc: 'Is receivecodes.com legit and safe for OTP verification? Learn how public temporary SMS sites work, major privacy risks, and why you should never use them for banking.',
      entityName: 'receivecodes.com',
      officialDomains: ['receivecodes.com'],
      verdictBadge: 'PUBLIC TEMP-SMS UTILITY (HIGH PRIVACY RISK)',
      verdictClass: 'amber',
      verdictSummary: 'receivecodes.com is a real public disposable phone-number website used to receive public SMS verification codes online—it is not a typical banking malware site by itself, BUT it is NOT private or secure. Every SMS arriving at a shared public number is visible to strangers worldwide and can lead to instant account takeover.',
      checklist: [
        'Zero Privacy: Anyone visiting the website at the same time can read every OTP code received on that shared number.',
        'Account Takeover Risk: Anyone else can trigger a password reset on accounts linked to a public temp number and lock you out permanently.',
        'Blocked by Major Services: Banks, WhatsApp, PayPal, Google, and Amazon actively reject VoIP/shared temporary numbers.',
        'Scammer Abuse Alert: Fraudsters sometimes use public SMS sites to create throwaway accounts—never share a personal code or pay someone offering temp OTP numbers.'
      ],
      howToVerify: 'Understand the difference between "exists as a utility" and "safe for personal accounts". Public SMS receiver websites expose incoming messages publicly on web pages. Only ever consider throwaway numbers for harmless, non-personal tests—never for email recovery, banking, UPI, social media, crypto wallets, or government portals.',
      redFlags: [
        'Using any public temp-SMS website for WhatsApp, Telegram, Gmail, PayPal, or banking recovery.',
        'Paying a stranger on Telegram or Fiverr to "rent" or share an SMS verification number.',
        'Entering your own personal email, password, or card number on a free SMS-code webpage.'
      ],
      whatToDo: [
        'Remove any public temporary phone number from your existing online accounts immediately.',
        'Use a real carrier SIM or an authenticator app (TOTP) / hardware passkey for 2FA security.',
        'If a scammer asked you to verify an account on receivecodes.com, stop communicating immediately.'
      ],
      sampleToTest: 'https://receivecodes.com',
      faqs: [
        { q: 'Is receivecodes.com a scam website or is it legit?', a: 'It is a functional public temporary-SMS utility website, not a fake store—however, because all messages are displayed publicly, using it for any real personal or financial account is unsafe.' },
        { q: 'Can other people see the OTP I receive on receivecodes.com?', a: 'Yes. Shared public numbers display incoming SMS codes openly on the website for anyone in the world to read.' },
        { q: 'Why did WhatsApp or Google ban my account after using a temporary SMS site?', a: 'Major platforms block recycled VoIP and public SMS-receiver numbers to stop spam bots, and strangers often re-register the same shared number minutes later.' },
        { q: 'What is a safer alternative to SMS OTP codes?', a: 'Use an authenticator app (Google Authenticator, Microsoft Authenticator, 1Password) or hardware passkeys tied to your own private device.' }
      ],
      relatedSlugs: [
        '/check/whatsapp-job-offer-scam',
        '/check/telegram-prepaid-task-scam',
        '/check/public-govdelivery-com',
        '/tools/website-legitimacy-checker',
        '/tools/app-legitimacy-checker',
        '/tools/phishing-email-sms-checker'
      ]
    },
    {
      slug: 'mycheckfree-com',
      targetQuery: 'mycheckfree hacked',
      title: 'Is MyCheckFree Legit or Hacked? Online Bill Pay Security & Phishing Check | IsThisScamOrReal.com',
      h1: 'Is MyCheckFree Legit or Hacked? Online Bill Pay Security & Phishing Check',
      metaDesc: 'Searching if MyCheckFree is legit or hacked? Learn about the official CheckFree / Fiserv bill-pay platform, common phishing scams, and how to secure your account.',
      entityName: 'MyCheckFree (mycheckfree.com)',
      officialDomains: ['mycheckfree.com', 'checkfreeweb.com'],
      verdictBadge: 'LEGITIMATE BILL-PAY PLATFORM (HIGH PHISHING TARGET)',
      verdictClass: 'emerald',
      verdictSummary: 'MyCheckFree (mycheckfree.com) is a legitimate electronic bill-payment portal operated by Fiserv / CheckFree and used by major U.S. utility companies, mortgage servicers, and banks. However, users frequently report fake "MyCheckFree account locked / failed bill payment" phishing emails—and reusing weak passwords across sites can cause credential-stuffing unauthorized access.',
      checklist: [
        'Official URL Check: Only sign in directly at https://mycheckfree.com (never through links in urgent payment-failed emails).',
        'Check If Hacked Safely: Log in manually by typing mycheckfree.com in your browser, review linked bank accounts and recent bill payments, and immediately rotate your password.',
        'Credential-Stuffing Warning: Most "mycheckfree hacked" reports stem from reused passwords leaked elsewhere or fake phishing login pages.',
        'Biller Direct Option: If unsure, pay your utility or lender directly through their own official website.'
      ],
      howToVerify: 'Type mycheckfree.com directly into your browser—never follow a link from an email claiming your auto-pay failed or your account was suspended. Check your bank statement for unrecognized ACH debits and verify whether your email appeared in past third-party breaches requiring a unique new password.',
      redFlags: [
        'Email says "MyCheckFree Billing Suspended" and links to a domain like mycheckfree-billing-support.com or .xyz/.top.',
        'Unrecognized payees, altered bank routing numbers, or unexpected email-change alerts inside your profile.',
        'Caller claiming to be CheckFree tech support asking for your bank login password or a one-time security code.'
      ],
      whatToDo: [
        'If you suspect unauthorized login activity, change your MyCheckFree password immediately to a unique 14+ character password.',
        'Contact your bank immediately to block unauthorized ACH debits if unexpected bill payments appear.',
        'Verify your utility company’s official website directly if you wish to switch off third-party e-bill aggregators.'
      ],
      sampleToTest: 'MyCheckFree Alert: Your scheduled utility payment failed. Update checking account at http://mycheckfree-verify-pay.top',
      faqs: [
        { q: 'Is MyCheckFree (mycheckfree.com) a legitimate company?', a: 'Yes. MyCheckFree is an authentic electronic bill-presentment and payment portal powered by Fiserv, a major U.S. financial technology provider.' },
        { q: 'Has MyCheckFree been hacked, or are those phishing emails?', a: 'Phishers routinely send fake failed-payment alerts targeting CheckFree users, and hackers also test leaked email/password pairs from other breaches. Always use a unique password and never click email login links.' },
        { q: 'How do I know if a MyCheckFree e-bill email is real?', a: 'Check that the sender domain is authentic and verify any due bill by typing mycheckfree.com or your utility company website directly into your browser.' },
        { q: 'What should I do if unauthorized payments left my bank via bill pay?', a: 'Notify your bank fraud department immediately under Regulation E dispute timelines, freeze compromised credentials, and report the incident at ReportFraud.ftc.gov.' }
      ],
      relatedSlugs: [
        '/check/erstatement-com',
        '/check/public-govdelivery-com',
        '/check/paypal-service-email',
        '/check/toll-road-unpaid-text',
        '/tools/website-legitimacy-checker',
        '/tools/phishing-email-sms-checker'
      ]
    },
    {
      slug: 'noreply-docusign',
      targetQuery: 'is docusign email legit',
      title: 'Is This DocuSign Email Legit or Phishing? How to Verify Before Clicking | IsThisScamOrReal.com',
      h1: 'Is This DocuSign Email Legit or Phishing? How to Verify Before Clicking',
      metaDesc: 'Check if a "Review Document" DocuSign email is real or phishing. Learn official @docusign.net domains, the DocuSign Security Code check, and invoice scam signs.',
      entityName: 'DocuSign Email Alerts (@docusign.net)',
      officialDomains: ['docusign.net', 'docusign.com'],
      verdictBadge: 'LEGITIMATE SERVICE (HEAVILY SPOOFED BY SCAMMERS)',
      verdictClass: 'amber',
      verdictSummary: 'DocuSign (@docusign.net and @docusign.com) is a legitimate e-signature platform—but attackers both spoof DocuSign emails AND abuse free DocuSign trial accounts to send fake Microsoft 365 login links or bogus invoices. Always use the unique Security Code at docusign.com instead of trusting the email button.',
      checklist: [
        'Check Sender Domain: Official DocuSign emails come from @docusign.net or @docusign.com—never @docusign-docs-verify.top.',
        'Use the Security Code Method: Scroll to the bottom of any real DocuSign email for its Alternate Signing Method Security Code, then visit docusign.com manually and click "Access Documents".',
        'Unexpected Signer Alert: Never open documents from unknown HR managers, bogus crypto refunds, or unexpected Geek Squad invoices.',
        'Watch the Redirect: Once inside a document, never enter your Microsoft 365, Google, or bank password on a follow-up link.'
      ],
      howToVerify: 'Do not click "Review Document" inside an unexpected email. Instead, open a new tab to https://www.docusign.com, click "Access Documents", and paste the Security Code printed near the bottom of the email. If the code fails or isn’t present, the email is a phishing spoof.',
      redFlags: [
        'Unexpected NDA, tax refund, or wire-transfer agreement from someone you have never dealt with.',
        'Button points to a shortened URL or third-party SharePoint/OneDrive credential harvester.',
        'Attachment is an HTML or PDF file pretending to be a DocuSign viewer.'
      ],
      whatToDo: [
        'Verify using the manual Access Documents Security Code at docusign.com.',
        'Forward suspicious DocuSign-themed phishing emails to spam@docusign.com.',
        'Paste suspicious email headers or links into our Phishing Email Checker.'
      ],
      sampleToTest: 'From: dse@docusign.net — Please DocuSign: Urgent Invoice_8912. Confirm Microsoft login to view.',
      faqs: [
        { q: 'Is dse@docusign.net a real DocuSign email address?', a: 'Yes, dse@docusign.net and dse_NA2@docusign.net are genuine DocuSign notification senders, though scammers sometimes create fake accounts on DocuSign itself to send malicious PDF links.' },
        { q: 'How do I verify a DocuSign email without clicking the main button?', a: 'Copy the Security Code at the bottom of the email, go directly to docusign.com in your browser, and click Access Documents.' },
        { q: 'Why would a real DocuSign email still be a scam?', a: 'Scammers abuse real trial accounts to attach fake Geek Squad or PayPal invoices containing callback phone numbers or phishing links inside the document.' },
        { q: 'Should I ever enter my email password to view a DocuSign file?', a: 'Never. Genuine DocuSign signing requests never ask for your Gmail, Outlook, or banking password on a third-party screen.' }
      ],
      relatedSlugs: [
        '/check/microsoft-security-alert',
        '/check/paypal-service-email',
        '/check/geek-squad-mcafee-invoice',
        '/check/public-govdelivery-com',
        '/tools/phishing-email-sms-checker',
        '/tools/website-legitimacy-checker'
      ]
    },
    {
      slug: 'usps-tracking-sms',
      targetQuery: 'is usps tracking text real or scam',
      title: 'Is USPS Tracking Text (Smishing) Real or a Scam? Official USPS Domains | IsThisScamOrReal.com',
      h1: 'Is USPS Tracking Text (Smishing) Real or a Scam? Official USPS Domains',
      metaDesc: 'Got a text claiming your USPS package has an incomplete address or warehouse fee? Learn why unsolicited USPS texts are smishing and how to check tracking safely.',
      entityName: 'USPS Delivery Text Alerts',
      officialDomains: ['usps.com'],
      verdictBadge: 'HIGH-VOLUME SMISHING SCAM TARGET',
      verdictClass: 'red',
      verdictSummary: 'Unsolicited text messages claiming your USPS package cannot be delivered due to an "incomplete address" or "unpaid redelivery fee" with a clickable link are almost always Smishing Scams. The U.S. Postal Service only sends tracking texts if YOU explicitly opted in with a tracking number—and official links always use usps.com.',
      checklist: [
        'Domain Rule: Real USPS pages live strictly on usps.com — NEVER usps-track-update.top, usps-redelivery.xyz, or bit.ly links.',
        'No Redelivery Card Fee: USPS never texts a link asking for $0.30 to $3.00 by credit card to fix an address.',
        'Sender Check: Smishing texts commonly arrive from random iMessage emails (@hotmail.com, @icloud.com) or foreign +63 / +44 / +852 numbers.',
        'Opt-In Rule: USPS does not text people randomly; you must first enter a tracking number on usps.com and request SMS updates.'
      ],
      howToVerify: 'Never tap links in delivery texts. If you are expecting a parcel, open your browser, go directly to https://tools.usps.com/go/TrackConfirmAction, or check your order page inside Amazon, eBay, or the merchant where you purchased the item.',
      redFlags: [
        'Claims your parcel was "suspended at the warehouse" due to an invalid street number or zip code.',
        'Asks for a tiny $0.99–$2.99 re-delivery fee by debit or credit card (designed to harvest card + OTP for large charges).',
        'Uses non-usps.com domains such as .top, .icu, .cfd, or .com with extra hyphens.'
      ],
      whatToDo: [
        'Do not reply "Y" or click any link inside the SMS.',
        'Forward the spam text to 7726 (SPAM) and report USPS-impersonating texts to spam@uspis.gov.',
        'If you already entered your card number, lock and replace the card with your bank immediately.'
      ],
      sampleToTest: 'USPS: Your package has arrived at the warehouse but cannot be delivered due to incomplete address. Update at https://usps-address-confirm.top',
      faqs: [
        { q: 'Does USPS ever send text messages with links to fix an address?', a: 'No. According to the U.S. Postal Inspection Service, USPS will never send an unsolicited text message with a link asking for money or address confirmation.' },
        { q: 'Why did the scammer ask me to reply "Y", close the message, and reopen it?', a: 'On iPhone iMessage and Android, links from unknown senders are automatically disabled for safety. Replying "Y" tells your phone you trust the sender and turns the phishing URL clickable.' },
        { q: 'Why do USPS scam texts only ask for 30 cents or $2?', a: 'Fraudsters ask for a tiny fee so victims enter their credit card number, CVV, and billing address carelessly—then use those card details for large unauthorized purchases or Apple/Google Pay provisioning.' },
        { q: 'How do I check my real USPS package safely?', a: 'Go directly to usps.com or open the merchant app (Amazon, Etsy, Walmart) where you placed the order.' }
      ],
      relatedSlugs: [
        '/check/fedex-dhl-customs-fee',
        '/check/india-post-tracking-sms',
        '/check/toll-road-unpaid-text',
        '/check/amazon-account-alert',
        '/tools/phishing-email-sms-checker',
        '/tools/website-legitimacy-checker'
      ]
    },
    {
      slug: 'amazon-account-alert',
      targetQuery: 'is amazon account locked email real or scam',
      title: 'Is This Amazon Account Locked Email Legit or a Phishing Scam? | IsThisScamOrReal.com',
      h1: 'Is This Amazon Account Locked Email Legit or a Phishing Scam?',
      metaDesc: 'Received an email or text saying your Amazon account is locked or an iPhone was ordered? Learn how to verify real Amazon alerts in Message Center without clicking links.',
      entityName: 'Amazon Account & Order Security Alerts',
      officialDomains: ['amazon.com', 'amazon.in', 'amazon.co.uk', 'amazon.ca', 'amazon.com.au'],
      verdictBadge: 'COMMON IMPERSONATION TARGET',
      verdictClass: 'red',
      verdictSummary: 'Fake "Amazon Account Locked", "Prime Auto-Renewal $139", and "Unauthorized iPhone Order" alerts are among the highest-volume phishing and refund-call scams worldwide. Genuine Amazon security messages always appear inside Your Account > Message Center on amazon.com and never ask for gift cards, remote access, or verification via non-Amazon links.',
      checklist: [
        'Use Message Center: Open the official Amazon app or amazon.com directly and visit Your Account > Your Messages. Every genuine Amazon email is archived there.',
        'Check Sender Domain: Authentic emails come strictly from @amazon.com (or regional @amazon.co.uk / @amazon.in)—never @amaz0n-support.com or Gmail.',
        'Never Call Unknown Invoice Numbers: Refund scams place fake $999 MacBook receipts with a toll-free support number that installs AnyDesk on your computer.',
        'No Gift Card Payments: Amazon customer service never asks you to buy Apple, Target, or Google Play gift cards to unlock an account.'
      ],
      howToVerify: 'Do not click "Verify Account" or call the helpline number printed inside the email. Open the official Amazon shopping app directly on your phone, check "Your Orders" for any pending charge, and view "Message Center" to see whether Amazon truly sent the notice.',
      redFlags: [
        'Sender domain has typos (amaz0n, amzon-security, billing-amazon-help.com).',
        'Claims an expensive iPhone or TV was just charged and pushes a phone number to "cancel immediately".',
        'Asks you to download a remote support app or share a 6-digit OTP code verbally.'
      ],
      whatToDo: [
        'Check Your Account > Message Center inside the official Amazon app.',
        'Report phishing emails to stop-spoofing@amazon.com.',
        'Enable app-based Two-Step Verification (2SV) on your Amazon login.'
      ],
      sampleToTest: 'From: support@amaz0n-account-verify.top — Your Amazon account is suspended. Verify card within 24 hours.',
      faqs: [
        { q: 'How do I check if an Amazon email is actually from Amazon?', a: 'Sign in directly through the Amazon app or amazon.com and open Your Account > Your Messages. If the alert is not listed inside Message Center, it is fake.' },
        { q: 'Does Amazon ever call me about a suspicious iPhone order and ask to install AnyDesk?', a: 'No. That is a textbook Amazon Refund Scam targeting bank accounts via remote desktop software.' },
        { q: 'What are official Amazon email domains?', a: 'Genuine messages end strictly with @amazon.com, @amazon.co.uk, @amazon.in, @amazon.ca, or @amazon.com.au—never hyphenated lookalikes.' },
        { q: 'What if I clicked a fake Amazon link and entered my password?', a: 'Change your Amazon password immediately, remove unknown devices, turn on 2-factor authentication, and alert your bank if you entered payment card numbers.' }
      ],
      relatedSlugs: [
        '/check/paypal-service-email',
        '/check/geek-squad-mcafee-invoice',
        '/check/apple-id-icloud-suspension',
        '/check/usps-tracking-sms',
        '/tools/phishing-email-sms-checker',
        '/tools/website-legitimacy-checker'
      ]
    },
    {
      slug: 'paypal-service-email',
      targetQuery: 'is service@paypal.com legit or scam',
      title: 'Is service@paypal.com Legit or Spoofed? How to Spot Fake PayPal Invoices | IsThisScamOrReal.com',
      h1: 'Is service@paypal.com Legit or Spoofed? How to Spot Fake PayPal Invoices',
      metaDesc: 'Even real emails from service@paypal.com can be PayPal Invoice Scams! Learn how scammers abuse real PayPal Money Requests and how to verify safely.',
      entityName: 'PayPal Invoices & service@paypal.com',
      officialDomains: ['paypal.com'],
      verdictBadge: 'OFFICIAL SENDER (ABUSED VIA FAKE INVOICES)',
      verdictClass: 'amber',
      verdictSummary: 'service@paypal.com is PayPal’s real automated email address—HOWEVER, scammers routinely send genuine PayPal Money Requests or Invoices containing fake Bitcoin purchase notes and a fraudulent "Call PayPal Fraud Desk" phone number inside the seller note box. You can safely ignore unpaid bogus invoices!',
      checklist: [
        'Genuine Email ≠ Real Charge: Anyone can create a PayPal account and send you a Money Request/Invoice, causing PayPal’s real servers to email you.',
        'Ignore Bogus Callback Numbers: Never call a support phone number written inside the note or seller message box of a PayPal invoice.',
        'Verify Inside PayPal App: Log in manually at paypal.com—an unpaid invoice or money request does NOT take money from your bank unless you approve it.',
        'Check Lookalike Domains: Traditional phishing still uses paypa1.com, paypal-resolution-center.xyz, or demands card re-entry.'
      ],
      howToVerify: 'Open a clean browser tab, navigate to https://www.paypal.com, and inspect your Activity log. If a bogus invoice is sitting there unpaid, no money has been deducted—simply decline or ignore it and never call the phone number printed inside the invoice text.',
      redFlags: [
        'Invoice seller note reads: "You paid $649 for Bitcoin/Norton. Call +1-888-XXX-XXXX within 24 hours to cancel."',
        'Sender domain is paypa1.com, paypal-security-support.top, or a free Gmail address.',
        'Claims you must first pay a "business account upgrade fee" to receive someone’s payment.'
      ],
      whatToDo: [
        'Never call phone numbers written inside an email or invoice note.',
        'Forward phishing emails to phishing@paypal.com and report bogus invoices inside paypal.com.',
        'Never pay an upfront fee to "unlock" or "upgrade" a PayPal account to receive funds.'
      ],
      sampleToTest: 'From: service@paypal.com — Seller Note: $699 Geek Squad charge confirmed. Call 1-800-555-0199 immediately to refund.',
      faqs: [
        { q: 'Why did a scam invoice arrive from the real service@paypal.com?', a: 'Scammers create throwaway PayPal business accounts and send real PayPal invoices with scam callback numbers pasted into the public note field, bypassing spam filters.' },
        { q: 'If I receive a fake PayPal invoice, did they already charge my bank?', a: 'No. An invoice or money request is only a request for payment. Until you click Pay or share access, no money leaves your account.' },
        { q: 'Is the "PayPal Business Account Upgrade Fee" real?', a: 'No! That is an advance-fee scam common on Facebook Marketplace and freelance platforms. Real PayPal never requires buyers or sellers to send refundable upgrade deposits.' },
        { q: 'How do I safely contact PayPal support?', a: 'Log into paypal.com directly and use the Help / Message Center link at the bottom of the official site.' }
      ],
      relatedSlugs: [
        '/check/geek-squad-mcafee-invoice',
        '/check/amazon-account-alert',
        '/check/noreply-docusign',
        '/check/mycheckfree-com',
        '/tools/phishing-email-sms-checker',
        '/tools/website-legitimacy-checker'
      ]
    },
    {
      slug: 'irs-tax-notice-scam',
      targetQuery: 'is this irs tax text or email a scam',
      title: 'Is This IRS Tax Notice Email, SMS, or Call Legit or a Scam? | IsThisScamOrReal.com',
      h1: 'Is This IRS Tax Notice Email, SMS, or Call Legit or a Scam?',
      metaDesc: 'Got a text, email, or threatening call from the IRS about unpaid taxes or an unclaimed tax refund? Learn the strict rules of real IRS contact and avoid tax scams.',
      entityName: 'IRS Tax Refund & Enforcement Alerts',
      officialDomains: ['irs.gov'],
      verdictBadge: 'GOVERNMENT IMPERSONATION SCAM',
      verdictClass: 'red',
      verdictSummary: 'The U.S. Internal Revenue Service (IRS) NEVER initiates contact with taxpayers by unsolicited SMS text message, WhatsApp, social media DM, or threatening robocall demanding immediate payment. Real IRS notices arrive first by official U.S. Postal Service mail and link strictly to irs.gov.',
      checklist: [
        'First Contact Rule: Real IRS tax issues begin with a formal numbered paper notice mailed through USPS—never a surprise SMS or arrest call.',
        'Official Website Only: Any authentic federal tax portal ends strictly in .gov (irs.gov)—never irs-tax-refund.com or .top/.org.',
        'Zero Gift Card / Crypto Demands: The IRS never asks for payment via Apple/Google gift cards, wire transfers, Venmo, Zelle, or Bitcoin ATMs.',
        'Check Your Online Account: Verify any tax balance safely inside your official IRS Online Account at https://www.irs.gov/payments.'
      ],
      howToVerify: 'Hang up immediately on threatening callers claiming to be IRS agents or Treasury officers, and never tap links inside "claim your $1,400 tax rebate" texts. Log in directly at irs.gov or call the official IRS helpline listed on irs.gov to verify your true tax status.',
      redFlags: [
        'SMS promising an unclaimed stimulus check, $1,400 rebate, or fast-track tax refund via clickable URL.',
        'Robocall warning an arrest warrant or lawsuit will be issued in 2 hours unless you pay immediately.',
        'Domain uses irs-gov-refund.top, irs.com, or asks for SSN + bank routing number on a non-.gov form.'
      ],
      whatToDo: [
        'Do not click links or return threatening tax calls.',
        'Forward IRS phishing emails or texts to phishing@irs.gov.',
        'Report impersonation scams to TIGTA (Treasury Inspector General for Tax Administration) and FTC ReportFraud.'
      ],
      sampleToTest: 'IRS Alert: You are eligible for a $1,400 tax rebate refund. Submit debit card details at https://irs-rebate-claim.top',
      faqs: [
        { q: 'Does the IRS send text messages about tax refunds or stimulus checks?', a: 'No. The IRS does not send unsolicited text messages or emails offering tax refunds, economic impact rebates, or links to verify banking details.' },
        { q: 'Can the IRS call the police to arrest me immediately over unpaid taxes?', a: 'No. Tax disputes go through written notices, audit correspondence, and formal legal procedures—never same-day phone threats demanding gift cards or wire transfers.' },
        { q: 'What is the only official IRS website?', a: 'https://www.irs.gov — always verify it ends in .gov (not .com, .org, or .top).' },
        { q: 'Where should I report fake IRS calls and texts?', a: 'Email phishing@irs.gov and file a report at ReportFraud.ftc.gov.' }
      ],
      relatedSlugs: [
        '/check/public-govdelivery-com',
        '/check/usps-tracking-sms',
        '/check/toll-road-unpaid-text',
        '/check/bank-kyc-update-sms',
        '/tools/phishing-email-sms-checker',
        '/scam-alerts'
      ]
    },
    {
      slug: 'whatsapp-job-offer-scam',
      targetQuery: 'is whatsapp job offer real or scam',
      title: 'Is a WhatsApp Recruiter Job Offer Legit or a Task Scam? | IsThisScamOrReal.com',
      h1: 'Is a WhatsApp Recruiter Job Offer Legit or a Task Scam?',
      metaDesc: 'Received an unsolicited WhatsApp or text message from a recruiter offering $150-$500/day for remote product-rating or video tasks? Spot the job scam red flags.',
      entityName: 'Unsolicited WhatsApp & Text Recruiter Jobs',
      officialDomains: [],
      verdictBadge: 'HIGH-RISK TASK / ADVANCE-FEE SCAM',
      verdictClass: 'red',
      verdictSummary: 'Unsolicited WhatsApp, SMS, or iMessage offers from "HR recruiters" promising $100–$500 (or ₹3,000–₹8,000) daily for 30–60 minutes of remote app-optimizing, hotel-rating, or YouTube-liking work are overwhelmingly Task Scams. Real companies verify candidates through official corporate emails and interviews—not random WhatsApp numbers.',
      checklist: [
        'Unsolicited Outreach: Legitimate agencies like Robert Half, Adecco, or LinkedIn recruiters do not cold-message random WhatsApp numbers offering $300/hour simple click work.',
        'Pay-to-Earn Trap: Any job that eventually asks YOU to deposit USDT, crypto, or bank funds to "reset/complete combo merchant orders" is 100% fraud.',
        'Check Official Careers Page: Verify the named agency or company domain independently before sharing resumes or bank details.',
        'Small Bait Warning: Task syndicates sometimes pay $5–$20 on Day 1 solely to hook victims into depositing thousands later.'
      ],
      howToVerify: 'Verify the recruiter’s email ends in the named company’s true corporate domain (not Gmail or a brand-new .top URL), confirm the role exists on the company’s official Careers page, and refuse immediately if asked to switch to Telegram "mentors" or deposit money into a task dashboard.',
      redFlags: [
        'Messages from international numbers (+62, +84, +92, +44, +1 VoIP) claiming "I got your resume from Indeed/LinkedIn" for an unnamed click-job.',
        'Requires Telegram training group filled with people posting suspicious payout screenshots.',
        'Salary wildly exceeds market pay for basic liking, subscribing, or data-clicking tasks.'
      ],
      whatToDo: [
        'Stop communicating before any "prepaid task" deposit is requested—and keep/report any small bait only without returning further funds.',
        'Block and report the WhatsApp recruiter inside the app.',
        'Never send copies of your passport, SSN, Aadhaar, or bank login to unverified recruiters.'
      ],
      sampleToTest: 'Hi, I am a recruiter from Indeed. Earn $250-$500/day working 1 hour remotely optimizing merchant apps. Reply YES for WhatsApp mentor.',
      faqs: [
        { q: 'Why did they actually pay me $15 for my first few tasks?', a: 'Task syndicates pay a tiny initial "trust bait" from stolen mule accounts so victims believe the platform is real and later deposit $500–$20,000 into rigged "combo tasks".' },
        { q: 'How do legitimate remote recruiters contact candidates?', a: 'Real recruiters use verified corporate email addresses, schedule voice/video interviews, and never ask candidates to pay deposits or use crypto wallets to receive wages.' },
        { q: 'What happens if I stop once they ask for a deposit?', a: 'Simply block them immediately across WhatsApp and Telegram. They may send empty threats about "incomplete contracts", which are completely fake.' },
        { q: 'Where can I check if a remote job link is safe?', a: 'Paste the job website URL or message text into our Website Legitimacy Checker or Crypto & Task-Scam Checker.' }
      ],
      relatedSlugs: [
        '/check/telegram-prepaid-task-scam',
        '/check/receivecodes-com',
        '/tools/crypto-investment-scam-checker',
        '/tools/phishing-email-sms-checker',
        '/category/job-employment',
        '/report-scam'
      ]
    },
    {
      slug: 'telegram-prepaid-task-scam',
      targetQuery: 'is telegram prepaid task job legit or scam',
      title: 'Are Telegram Prepaid Merchant & Video-Liking Tasks Legit or a Scam? | IsThisScamOrReal.com',
      h1: 'Are Telegram Prepaid Merchant & Video-Liking Tasks Legit or a Scam?',
      metaDesc: 'Asked to join a Telegram group and deposit money for prepaid merchant tasks to unlock your balance? Learn how Telegram task syndicates trap victims.',
      entityName: 'Telegram Prepaid Task & Welfare Orders',
      officialDomains: [],
      verdictBadge: 'ORGANIZED ADVANCE-FEE SCAM',
      verdictClass: 'red',
      verdictSummary: 'Yes — Telegram "prepaid task", "merchant welfare order", "YouTube liking", and "Google Maps hotel review" jobs are 100% organized fraud syndicates. The dashboard showing your rising commission balance is completely fabricated; once you deposit money for "Task 4", your withdrawal stays permanently frozen behind escalating deposit demands.',
      checklist: [
        'Pay-to-Withdraw Is Always Fraud: No legitimate employer freezes your salary until you transfer ₹5,000–₹1,00,000 (or $500–$5,000 USDT) into a "merchant order".',
        'Shill Group Bots: Almost everyone else in the Telegram VIP chat posting bank payout screenshots is an accomplice or automated bot.',
        'Disposable Websites: The task portal typically runs on disposable .top, .vip, .cc, or .xyz URLs registered days earlier.',
        'Account Freezing Risk: Receiving "bait payouts" can expose your bank account to cybercrime lien holds if the syndicate funded them from another victim.'
      ],
      howToVerify: 'Test the rule in one second: ask whether you can deduct any required "prepaid task cost" directly from the commission already visible in your dashboard. Scammers always refuse because the balance is fake numbers in HTML—only your real-money deposit is real.',
      redFlags: [
        'Promises ₹150–₹500 per YouTube like or Google review, followed by "Prepaid Welfare Task" tiers.',
        'Claims you hit a "Lucky / Triple Combo Order" and must pay more to avoid losing previous deposits.',
        'Asks you to send UPI/IMPS/USDT to rotating personal or shell-company accounts.'
      ],
      whatToDo: [
        'Do NOT deposit another rupee or dollar trying to "unlock" frozen money—the sunk-cost trap never unlocks.',
        'Screenshot the Telegram usernames, payment UPI IDs/wallet addresses, and website URL.',
        'Call 1930 / cybercrime.gov.in (India) or FBI IC3 / FTC (USA) immediately to trace the destination accounts.'
      ],
      sampleToTest: 'Prepaid Welfare Task #14: Deposit Rs 15,000 to unlock Rs 24,500 frozen commission on Telegram task portal.',
      faqs: [
        { q: 'If I pay just the last prepaid combo task, will I get my frozen money back?', a: 'No. The syndicate immediately invents a "credit score violation", "tax fee", or another combo order to extract even more money. Cut losses immediately.' },
        { q: 'Are the other 30 members in the Telegram group real workers?', a: 'No. They are controlled by the scam gang to pressure victims with fake screenshots of completed withdrawals.' },
        { q: 'Why do they claim a famous brand like Amazon, Marriott, or YouTube sponsors the tasks?', a: 'They hijack trusted brand logos without permission to seem credible. None of those companies run prepaid Telegram task groups.' },
        { q: 'Can my bank freeze my account for receiving the small initial payout?', a: 'Yes, in India and several jurisdictions, banks can place a lien on accounts that received funds from compromised fraud layers. Report the incident quickly.' }
      ],
      relatedSlugs: [
        '/check/whatsapp-job-offer-scam',
        '/tools/crypto-investment-scam-checker',
        '/tools/app-legitimacy-checker',
        '/check/receivecodes-com',
        '/category/job-employment',
        '/report-scam'
      ]
    },
    {
      slug: 'fedex-dhl-customs-fee',
      targetQuery: 'is fedex or dhl customs fee text legit',
      title: 'Is This FedEx or DHL Customs Duty Fee SMS Legit or Phishing? | IsThisScamOrReal.com',
      h1: 'Is This FedEx or DHL Customs Duty Fee SMS Legit or Phishing?',
      metaDesc: 'Received a FedEx or DHL text or call claiming a parcel needs customs clearance fees or contains illegal goods? Verify authentic DHL/FedEx domains and scam clues.',
      entityName: 'FedEx & DHL Customs / Delivery Notices',
      officialDomains: ['fedex.com', 'dhl.com'],
      verdictBadge: 'PARCEL PHISHING & IMPERSONATION TARGET',
      verdictClass: 'red',
      verdictSummary: 'Unexpected SMS links or intimidating calls claiming a FedEx or DHL parcel is stuck in customs—either needing a small card payment or allegedly containing illegal passports/drugs ("Digital Arrest")—are classic scams. Authentic customs notices come via official fedex.com or dhl.com tracking numbers you recognize.',
      checklist: [
        'Official Root Domain: Only trust links ending strictly in fedex.com or dhl.com — never fedex-customs-pay.xyz or dhl-clearance.top.',
        'Check Your Tracking Number Independently: Enter the airwaybill number directly at fedex.com or dhl.com.',
        'Digital Arrest Warning: FedEx/DHL NEVER transfer you to "CBI / Narcotics / Federal Police" over Skype or WhatsApp video calls to clear your name.',
        'Verify with the Seller: Confirm directly with the overseas store or sender whether an international duty genuinely applies.'
      ],
      howToVerify: 'Ignore embedded links and phone numbers in unsolicited courier texts. Copy only the tracking number, open fedex.com or dhl.com manually, and inspect the official customs status. If the message claims law enforcement seized a package sent in your name with drugs or forged passports, hang up immediately—that is the Digital Arrest extortion scam.',
      redFlags: [
        'Threatens your bank accounts will be frozen or you must stay on a live Skype/WhatsApp video call with "police" for a parcel you never sent.',
        'Asks for a $1.99–$3.50 redelivery fee on a short link or non-official domain.',
        'Sent from a personal mobile number or free email address.'
      ],
      whatToDo: [
        'Never transfer money for "customs clearance verification" over video calls.',
        'Forward suspicious FedEx phishing to abuse@fedex.com or DHL phishing to phishing-dpdhl@dhl.com.',
        'Verify any courier URL inside our Website Legitimacy Checker before opening.'
      ],
      sampleToTest: 'FedEx Customs Alert: Your international parcel #7712 has unpaid duty fee of $2.99. Pay at https://fedex-duty-pay.top',
      faqs: [
        { q: 'Do FedEx or DHL ever connect customers to police on WhatsApp or Skype over a parcel?', a: 'No. Legitimate courier companies and police agencies never conduct legal interrogations or "digital arrests" over video calls or demand security deposits.' },
        { q: 'How do genuine DHL/FedEx customs fees get collected?', a: 'Official duties appear directly under your valid waybill inside dhl.com or fedex.com, or are collected upon official invoice/delivery with official domain portals.' },
        { q: 'Why did the caller already know my phone number or partial address?', a: 'Criminals combine leaked marketing databases from unrelated e-commerce data breaches to make cold calls sound convincing.' },
        { q: 'What is the emergency helpline in India for fake FedEx/DHL Digital Arrest calls?', a: 'Hang up immediately and dial 1930 or report at cybercrime.gov.in.' }
      ],
      relatedSlugs: [
        '/check/usps-tracking-sms',
        '/check/india-post-tracking-sms',
        '/check/toll-road-unpaid-text',
        '/tools/website-legitimacy-checker',
        '/tools/phishing-email-sms-checker',
        '/scam-alerts'
      ]
    },
    {
      slug: 'apple-id-icloud-suspension',
      targetQuery: 'is apple id locked email legit or phishing',
      title: 'Is This Apple ID / iCloud Account Locked Alert Legit or Phishing? | IsThisScamOrReal.com',
      h1: 'Is This Apple ID / iCloud Account Locked Alert Legit or Phishing?',
      metaDesc: 'Received an alert claiming your Apple Account or iCloud is locked, full, or compromised? Learn how to check Apple security alerts safely without falling for phishing.',
      entityName: 'Apple Account & iCloud Alerts',
      officialDomains: ['apple.com', 'icloud.com'],
      verdictBadge: 'PHISHING & ACCOUNT-HIJACK TARGET',
      verdictClass: 'red',
      verdictSummary: 'Phishing emails and SMS texts warning that your "Apple ID has been disabled" or "iCloud photos will be deleted today" are engineered to steal your Apple password and 2FA code—and scammers even target stolen-iPhone victims with fake "iPhone Found" links to bypass Activation Lock.',
      checklist: [
        'Official Apple Domains: Genuine Apple security emails come strictly from @email.apple.com, @apple.com, or @icloud.com.',
        'Check Settings Directly: Open Settings > [Your Name] on your iPhone/iPad or sign in directly at https://account.apple.com instead of clicking email buttons.',
        'Never Share MFA Codes: Real Apple Support never calls asking for your screen passcode or 6-digit verification code.',
        'Lost iPhone Warning: Never enter your Apple ID passcode on a text link claiming "Your lost iPhone was turned on / located at..." — that is a trap to remove Find My lock.'
      ],
      howToVerify: 'Open your iPhone Settings app and tap your Apple Account at the top. If Apple truly locked your account or detected a security event, an official notification will appear directly inside iOS Settings or at account.apple.com.',
      redFlags: [
        'Link directs to appleid-unlock-support.top, icloud-find-device.xyz, or any non-apple.com/icloud.com domain.',
        'Urgent countdown warning all iCloud photos/backups will be permanently deleted in 24 hours.',
        'Fake SMS claiming your stolen iPhone was just located and asking you to sign in to view the map.'
      ],
      whatToDo: [
        'Forward fake Apple emails to reportphishing@apple.com.',
        'Ensure Stolen Device Protection and Two-Factor Authentication are turned ON in iOS Settings.',
        'If you entered your password on a phishing link, change your Apple Account password immediately inside Settings.'
      ],
      sampleToTest: 'Apple Security Alert: Your iCloud account has been locked due to unauthorized sign-in. Unlock now at https://appleid-verify-icloud.top',
      faqs: [
        { q: 'How do I check if an Apple invoice or iCloud suspension email is real?', a: 'Open Settings > [Your Name] > Media & Purchases on your device, or visit reportaproblem.apple.com directly.' },
        { q: 'Will Apple ever text me a link to locate a stolen iPhone?', a: 'No. Thieves use fake "Find My iPhone located" texts to trick stolen-device owners into typing their Apple password so the thief can erase Activation Lock and resell the phone.' },
        { q: 'Does Apple ever ask for my device passcode over the phone?', a: 'Never. Neither Apple Support nor law enforcement needs your iPhone passcode over a call.' },
        { q: 'What domains are genuinely owned by Apple?', a: 'apple.com and icloud.com (including official subdomains like email.apple.com and account.apple.com).' }
      ],
      relatedSlugs: [
        '/check/microsoft-security-alert',
        '/check/amazon-account-alert',
        '/check/netflix-billing-update',
        '/tools/website-legitimacy-checker',
        '/tools/phishing-email-sms-checker',
        '/tools/app-legitimacy-checker'
      ]
    },
    {
      slug: 'microsoft-security-alert',
      targetQuery: 'is accountprotection.microsoft.com legit',
      title: 'Is account-security-noreply@accountprotection.microsoft.com Legit or Fake? | IsThisScamOrReal.com',
      h1: 'Is account-security-noreply@accountprotection.microsoft.com Legit or Fake?',
      metaDesc: 'Wondering if accountprotection.microsoft.com is legit or a scam? Learn what triggers real Microsoft unusual sign-in emails and how to verify safely.',
      entityName: 'accountprotection.microsoft.com',
      officialDomains: ['accountprotection.microsoft.com', 'microsoft.com', 'live.com'],
      verdictBadge: 'VERIFIED OFFICIAL MICROSOFT DOMAIN',
      verdictClass: 'emerald',
      verdictSummary: 'Yes — account-security-noreply@accountprotection.microsoft.com is Microsoft’s official security notification domain for Outlook, Xbox, and Microsoft 365 accounts. Receiving an unexpected alert from it usually means someone else tried logging into your account (or your VPN triggered it)—you should verify directly at account.microsoft.com rather than clicking email buttons.',
      checklist: [
        'Official Root Domain: Confirm the address ends strictly in .microsoft.com (specifically accountprotection.microsoft.com), not microsof1-security.com.',
        'Check Recent Activity Manually: Open a new browser tab to https://account.microsoft.com/security and inspect Recent Sign-In Activity.',
        'Never Disable Alerts: Even if bots fail to guess your password, repeated single-use code emails mean your email address is in a breached password list.',
        'No Tech-Support Phone Numbers: Real Microsoft alerts do NOT instruct you to call an urgent 1-800 toll-free number.'
      ],
      howToVerify: 'Inspect the true sender header carefully to verify it ends in @accountprotection.microsoft.com and passes SPF/DKIM checks. Then open https://account.microsoft.com in a clean browser tab to inspect your sign-in map, change any weak password, and enable passwordless Microsoft Authenticator protection.',
      redFlags: [
        'Sender domain replaces letters (micr0soft, rnicrosoft) or ends in a third-party domain like .top or .support.',
        'Email urges you to call a 1-800 "Microsoft Security Desk" phone number immediately.',
        'Pop-up screen freezes your browser playing loud alarms claiming Windows Defender detected a virus.'
      ],
      whatToDo: [
        'Open account.microsoft.com manually to check recent sign-in attempts.',
        'Upgrade to a unique password plus Two-Step Verification or Microsoft Authenticator.',
        'Ignore and close full-screen browser "Windows Security Locked" scam popups (press Alt+F4 or Cmd+Q).'
      ],
      sampleToTest: 'From: account-security-noreply@accountprotection.microsoft.com — Unusual sign-in activity detected. Review at https://account.microsoft.com',
      faqs: [
        { q: 'Is accountprotection.microsoft.com a real Microsoft website?', a: 'Yes, accountprotection.microsoft.com is an official subdomain owned by Microsoft Corporation for sending account verification codes and unusual sign-in alerts.' },
        { q: 'Why do I keep getting single-use code emails from Microsoft when I didn’t log in?', a: 'Automated credential bots are trying your email address on Microsoft login pages. If they don’t have your password or authenticator approval, your account stays protected—add 2FA or a login alias for peace of mind.' },
        { q: 'Does Microsoft ever show a fullscreen popup with a toll-free number to unlock Windows?', a: 'No. Fullscreen warning popups with audio alarms and phone numbers are tech-support scareware scams.' },
        { q: 'How do I inspect an email if I suspect the Microsoft header was spoofed?', a: 'Copy the sender address and links inside the email into our free Phishing Email & SMS Checker before clicking anything.' }
      ],
      relatedSlugs: [
        '/check/apple-id-icloud-suspension',
        '/check/noreply-docusign',
        '/check/geek-squad-mcafee-invoice',
        '/check/public-govdelivery-com',
        '/tools/phishing-email-sms-checker',
        '/tools/website-legitimacy-checker'
      ]
    },
    {
      slug: 'netflix-billing-update',
      targetQuery: 'is netflix payment declined email legit or scam',
      title: 'Is This Netflix Payment Declined Email Legit or a Phishing Link? | IsThisScamOrReal.com',
      h1: 'Is This Netflix Payment Declined Email Legit or a Phishing Link?',
      metaDesc: 'Received an SMS or email claiming your Netflix membership is on hold due to a declined card? Check official Netflix billing rules and avoid card-stealing links.',
      entityName: 'Netflix Membership & Billing Alerts',
      officialDomains: ['netflix.com'],
      verdictBadge: 'FREQUENT PHISHING IMPERSONATION',
      verdictClass: 'red',
      verdictSummary: 'Fake "Your Netflix membership has been suspended / payment declined" emails and SMS texts are classic card-harvesting phishing traps. Even if your card genuinely expired, never click an email button—open the official Netflix app or sign in manually at netflix.com to check Billing Details.',
      checklist: [
        'Verify Directly at Netflix.com: Sign in manually at https://www.netflix.com/youraccount to see if there is any real billing banner.',
        'Check Sender Domain: Official Netflix emails end strictly in @mailer.netflix.com or @account.netflix.com.',
        'SMS Suspicion: If a text urges you to re-enter your card number or CVV via a shortened or non-netflix.com link, it is phishing.',
        'Never Share Full Card + PIN: Netflix never asks for your bank login or ATM PIN to fix a monthly subscription.'
      ],
      howToVerify: 'Open Netflix on your TV, phone app, or by typing netflix.com in your browser. If a genuine payment issue exists, Netflix displays an immediate banner right inside your logged-in Account settings.',
      redFlags: [
        'Link leads to netf1ix-billing.top, renew-netflix-account.xyz, or a non-netflix.com URL.',
        'Message demands card re-entry within 24 hours or threatens immediate permanent account deletion.',
        'Form requests your bank account password, mother’s maiden name, or Social Security Number (Netflix never asks for these).'
      ],
      whatToDo: [
        'Update billing strictly inside netflix.com if needed.',
        'Forward suspicious Netflix phishing emails or texts to phishing@netflix.com.',
        'Test any billing URL first inside our Website Legitimacy Checker.'
      ],
      sampleToTest: 'Netflix Alert: Your last payment failed. Update billing within 24 hours at https://netflix-billing-update.top',
      faqs: [
        { q: 'Does Netflix send SMS messages to update credit card details?', a: 'Scammers overwhelmingly use fake Netflix billing SMS texts. Even if you receive a notice, always open netflix.com directly instead of tapping SMS links.' },
        { q: 'What happens if I really missed a Netflix payment?', a: 'You will see a clear notice when you open the Netflix app on your TV or phone, and you can update payment directly inside Account Settings.' },
        { q: 'Why do fake Netflix pages ask for my SSN or bank login?', a: 'Phishing kits try to collect complete identity and banking details alongside your credit card number for identity theft.' },
        { q: 'Where can I report fake Netflix messages?', a: 'Send screenshots or forward the suspicious message to phishing@netflix.com.' }
      ],
      relatedSlugs: [
        '/check/amazon-account-alert',
        '/check/apple-id-icloud-suspension',
        '/check/paypal-service-email',
        '/check/mycheckfree-com',
        '/tools/website-legitimacy-checker',
        '/tools/phishing-email-sms-checker'
      ]
    },
    {
      slug: 'bank-kyc-update-sms',
      targetQuery: 'is bank kyc update sms link or apk real or scam',
      title: 'Is This Bank KYC Expiry / PAN Update SMS or APK Link Legit or Fraud? | IsThisScamOrReal.com',
      h1: 'Is This Bank KYC Expiry / PAN Update SMS or APK Link Legit or Fraud?',
      metaDesc: 'Received an SMS warning your SBI, HDFC, ICICI, Chase, or bank account will be blocked tonight unless you update KYC or install an APK? Learn how to verify safely.',
      entityName: 'Bank KYC Update & Netbanking Block SMS',
      officialDomains: ['sbi.co.in', 'onlinesbi.sbi', 'hdfcbank.com', 'icicibank.com', 'chase.com', 'bankofamerica.com'],
      verdictBadge: 'HIGH-SEVERITY PHISHING & MALWARE SCAM',
      verdictClass: 'red',
      verdictSummary: 'Urgent text messages claiming your bank account, YONO app, credit card, or PAN/KYC will be blocked in 24 hours unless you tap a link or install a WhatsApp .apk file are 100% Bank Phishing Scams. Legitimate banks never ask for KYC via personal 10-digit mobile numbers, bit.ly links, or WhatsApp APK files.',
      checklist: [
        'Official App / Branch Rule: Always verify KYC status inside your bank’s official Google Play / App Store app or by visiting a branch in person.',
        'Never Install Bank APKs: Files like SBI-KYC.apk, RewardPoints.apk, or CustomerSupport.apk silently steal your incoming banking OTPs.',
        'Never Enter Card PIN / Netbanking Password on SMS Links: Real bank SMS updates never direct you to .top, .xyz, .ngrok, or unverified web forms.',
        'Verify Sender Header: Fraudulent KYC alerts commonly come from random 10-digit mobile numbers instead of registered bank alphabetic headers.'
      ],
      howToVerify: 'Ignore any link or phone number in the SMS. Open your bank’s official mobile application or call the official customer care helpline printed on the back of your physical debit or credit card.',
      redFlags: [
        'Claims "Your SBI YONO / HDFC NetBanking / Chase account is suspended today due to incomplete PAN/KYC".',
        'Sends an .apk installation file over WhatsApp or Telegram.',
        'Asks you to enter Customer ID, profile password, ATM PIN, and live OTP on a strange webpage.'
      ],
      whatToDo: [
        'Never install unknown .apk files or allow "Install Unknown Apps" permissions.',
        'If you clicked and entered banking passwords or OTPs, call your bank immediately and dial 1930 (India) or your local bank fraud line.',
        'Report scam numbers and headers at sancharsaathi.gov.in (Chakshu) in India or 7726 globally.'
      ],
      sampleToTest: 'Dear customer your SBI YONO account is blocked today due to PAN KYC expiry. Update now http://sbi-kyc-verify.top',
      faqs: [
        { q: 'Do banks ever send WhatsApp messages with .apk files for KYC updates?', a: 'Never. No bank in India, the US, UK, or anywhere globally distributes KYC apps as WhatsApp .apk files—all of them are OTP-stealing trojans.' },
        { q: 'How do I check if my bank KYC really needs updating?', a: 'Open your bank’s official app from the Play Store/App Store, log into official internet banking directly, or visit your home branch.' },
        { q: 'What about SMS alerts saying ₹9,850 credit card reward points expire tonight?', a: 'Reward-points expiry SMS links are another version of the same phishing trap designed to steal your card details and netbanking OTPs.' },
        { q: 'What should I do within the first 2 hours if money was debited?', a: 'Freeze your account/cards via your bank fraud helpline immediately and report at cybercrime.gov.in / dial 1930 (India) or your bank’s emergency fraud team.' }
      ],
      relatedSlugs: [
        '/check/erstatement-com',
        '/check/mycheckfree-com',
        '/check/india-post-tracking-sms',
        '/tools/app-legitimacy-checker',
        '/tools/website-legitimacy-checker',
        '/scam-alerts'
      ]
    },
    {
      slug: 'geek-squad-mcafee-invoice',
      targetQuery: 'is geek squad renewal invoice email real or scam',
      title: 'Is This Geek Squad or McAfee Auto-Renewal Invoice Email Real or a Scam? | IsThisScamOrReal.com',
      h1: 'Is This Geek Squad or McAfee Auto-Renewal Invoice Email Real or a Scam?',
      metaDesc: 'Received an unexpected $399–$599 invoice for Geek Squad, McAfee, or Norton auto-renewal? Learn why these callback invoice emails are refund scams.',
      entityName: 'Geek Squad / McAfee / Norton Renewal Invoices',
      officialDomains: ['bestbuy.com', 'mcafee.com', 'norton.com'],
      verdictBadge: 'REFUND CALLBACK PHISHING SCAM',
      verdictClass: 'red',
      verdictSummary: 'Unexpected emails (often attached as PDFs or sent from random Gmail accounts) claiming you were just charged $349–$599 for Geek Squad, McAfee, or Norton auto-renewal are classic Refund Callback Scams. No charge has actually occurred—the scammer wants you to panic and call the fake toll-free phone number on the invoice.',
      checklist: [
        'Check Your Bank Statement First: Almost 100% of these invoices never touched your bank account or credit card.',
        'Do NOT Call the Invoice Number: The phone number connects to a call center that tries to install AnyDesk/TeamViewer on your computer to process a fake "refund".',
        'Inspect Sender Email: Fake invoices typically arrive from random @gmail.com, @outlook.com, or disposable webmail accounts.',
        'Verify at Official Site Only: If you genuinely subscribe to Best Buy or McAfee, check Subscriptions directly at bestbuy.com or mcafee.com.'
      ],
      howToVerify: 'First, check your actual credit card or bank app for any matching $399/$499 charge—if none exists, the invoice is 100% fabricated. Delete the email without calling the printed number or opening attached PDF/HTML receipts.',
      redFlags: [
        'Large bold phone number saying "Call 1-888-XXX-XXXX within 24 hours to cancel auto-debit".',
        'Sent from an individual Gmail/Yahoo account or blind-copied (BCC) to multiple strangers.',
        'Agent on the phone asks you to log into your online bank while sharing your screen so they can "over-refund" you by mistake.'
      ],
      whatToDo: [
        'Delete the fake invoice and never call the phone number printed inside it.',
        'If you already let a caller connect to your computer, disconnect Wi-Fi immediately, uninstall AnyDesk/TeamViewer, and notify your bank.',
        'Test suspicious invoice text inside our Phishing Email Checker.'
      ],
      sampleToTest: 'Geek Squad Renewal Invoice #GS9021: $499.99 will be auto-debited today. Call +1-888-555-0144 immediately to cancel.',
      faqs: [
        { q: 'Why did a fake McAfee or Geek Squad invoice come from a normal Gmail address?', a: 'Refund scam gangs use compromised or bulk Gmail accounts and PDF attachments to slip past automated domain filters.' },
        { q: 'What happens if I call the cancellation number on the invoice?', a: 'A fake support agent walks you through installing remote-access software, claims they accidentally refunded $4,999 instead of $499, and pressures you to wire back the difference or buy gift cards.' },
        { q: 'Should I reply to unsubscribe from a fake invoice email?', a: 'No. Replying confirms your email address is active. Mark it as spam or phishing and delete it.' },
        { q: 'Where do I check if a real Best Buy Geek Squad plan is active?', a: 'Sign in directly at https://www.bestbuy.com and view Plans & Subscriptions.' }
      ],
      relatedSlugs: [
        '/check/paypal-service-email',
        '/check/amazon-account-alert',
        '/check/noreply-docusign',
        '/check/microsoft-security-alert',
        '/tools/phishing-email-sms-checker',
        '/tools/app-legitimacy-checker'
      ]
    },
    {
      slug: 'toll-road-unpaid-text',
      targetQuery: 'is unpaid toll road text real or smishing',
      title: 'Is This Unpaid Toll Road Fine SMS (E-ZPass / SunPass / Linkt) Legit or Smishing? | IsThisScamOrReal.com',
      h1: 'Is This Unpaid Toll Road Fine SMS (E-ZPass / SunPass / Linkt) Legit or Smishing?',
      metaDesc: 'Got a text demanding immediate payment for an unpaid toll balance (SunPass, E-ZPass, FasTrak, Linkt, Salik) to avoid late fees? Spot toll smishing instantly.',
      entityName: 'Toll Road Unpaid Balance Texts',
      officialDomains: ['sunpass.com', 'ezpassny.com', 'linkt.com.au', 'salik.ae'],
      verdictBadge: 'MASS SMISHING WAVE (USA / AU / UAE)',
      verdictClass: 'red',
      verdictSummary: 'Unsolicited text messages claiming you owe an urgent unpaid toll balance ($4.99–$11.50) with a midnight deadline or license suspension threat are part of a massive global Toll Smishing campaign. Real toll agencies send official mailed invoices or update balances inside your registered account—not urgent .top/.xyz payment links from foreign phone numbers.',
      checklist: [
        'Check Official Toll Agency Domain: Only log into your real toll account via its verified domain (e.g. sunpass.com, linkt.com.au, salik.ae)—never sunpass-toll-notice.com or ezpass-pay.top.',
        'Check Sender Origin: Toll smishing frequently arrives from international country codes (+63, +44, +62) or random Gmail iMessage IDs.',
        'License Threat Red Flag: Legitimate toll agencies do not threaten immediate driver-license suspension by SMS in 12 hours.',
        'Check Even If You Drove Recently: Scammers broadcast millions of texts blindly knowing millions of drivers commute weekly.'
      ],
      howToVerify: 'Close the text message and open your browser directly to your state or regional toll agency website (from your own bookmark or physical toll transponder card). If your account shows $0.00 due, the SMS is confirmed smishing.',
      redFlags: [
        'URL contains extra words like -toll-portal, -pay-balance, or ends in .top, .xyz, .cfd, or .icu.',
        'Small fee ($6.99 / $11.50) paired with threat of $50 late penalty or registration suspension tonight.',
        'Asks you to reply "Y" first to activate the link.'
      ],
      whatToDo: [
        'Forward the spam text to 7726 (USA/UK/AU/CA) and delete it.',
        'Never enter credit/debit card details on links opened from toll texts.',
        'If you already submitted card details, lock your card via your bank app right away.'
      ],
      sampleToTest: 'E-ZPass Final Reminder: Pay $6.99 unpaid toll balance before midnight at https://ezpass-toll-settle.top to avoid $50 fine.',
      faqs: [
        { q: 'Why did I get a SunPass or E-ZPass toll text when I don’t even own a car or live in that state?', a: 'Smishing kits blast millions of sequential phone numbers indiscriminately—receiving the text is pure mass spam, not targeted billing.' },
        { q: 'Do toll road operators ever text links with .top or .com-pay domains?', a: 'Never. Official state toll authorities use dedicated government or established regional agency portals.' },
        { q: 'What happens if I reply "Y" to a toll scam SMS?', a: 'Replying marks your number as active and enables clickable links inside iMessage/SMS.' },
        { q: 'How can I double-check if I truly missed a toll?', a: 'Visit your state toll authority’s official website directly via search or your physical transponder statement and search your license plate.' }
      ],
      relatedSlugs: [
        '/check/usps-tracking-sms',
        '/check/irs-tax-notice-scam',
        '/check/mycheckfree-com',
        '/tools/website-legitimacy-checker',
        '/tools/phishing-email-sms-checker',
        '/scam-alerts'
      ]
    },
    {
      slug: 'instagram-verified-copyright-dm',
      targetQuery: 'is instagram copyright violation dm legit or phishing',
      title: 'Is This Instagram Copyright Violation / Blue Badge DM Legit or Phishing? | IsThisScamOrReal.com',
      h1: 'Is This Instagram Copyright Violation / Blue Badge DM Legit or Phishing?',
      metaDesc: 'Got a DM or email warning your Instagram account will be deleted in 24 hours for copyright infringement? Learn how Meta contacts users and protect your account.',
      entityName: 'Instagram Copyright & Verification Appeals',
      officialDomains: ['instagram.com', 'meta.com', 'facebook.com'],
      verdictBadge: 'ACCOUNT-HIJACK PHISHING SCAM',
      verdictClass: 'red',
      verdictSummary: 'Direct Messages on Instagram or emails claiming "Your account violated copyright and will be permanently disabled in 24 hours — click here to appeal" are Account-Hijack Phishing Scams. Meta NEVER notifies you about policy strikes via random Instagram DMs or third-party appeal forms.',
      checklist: [
        'Use Official In-App Check: Open Instagram Settings > Accounts Center > Password and Security > Emails from Instagram. Every genuine Meta security email is listed there.',
        'Official Policy Channel: Real Instagram violations appear inside Account Status in the official app—never via a DM from "@support_help_center_92".',
        'Domain Check: Authentic Instagram links never use instagram-appeal-form.top, meta-copyright-review.xyz, or Google Forms.',
        'Protect 2FA: Never enter your Instagram password or 6-digit authentication code on a third-party appeal link.'
      ],
      howToVerify: 'Open the official Instagram app directly, tap Profile > Menu > Settings & Privacy > Account Status to view any genuine strike, and check "Emails from Instagram" to confirm whether any security email actually came from Meta.',
      redFlags: [
        'DM sent from a stranger or lookalike support handle threatening deletion in 12–24 hours.',
        'Links to a clone Instagram login page asking for current password + 2FA recovery code.',
        'Offers "Free Blue Verified Badge Activation" if you click an external confirmation link.'
      ],
      whatToDo: [
        'Ignore and block any DM claiming copyright violation or free blue-check verification.',
        'Turn on Authenticator App Two-Factor Authentication inside Accounts Center.',
        'Check any appeal URL first with our Website Legitimacy Checker.'
      ],
      sampleToTest: 'Instagram Help Center: Your page violated copyright rules and will be deleted in 24 hours. Appeal at https://ig-copyright-appeal.top',
      faqs: [
        { q: 'Does Instagram ever send copyright warning messages via Instagram DM?', a: 'No. Instagram notifies account holders via official Account Status inside the app and genuine emails logged in Emails from Instagram.' },
        { q: 'Why do scammers target Instagram creator and business accounts with copyright DMs?', a: 'Hijacked accounts with established followers are used to promote crypto giveaways, impersonate owners to ask friends for money, or held for ransom.' },
        { q: 'How can I verify an email claiming to be from Instagram?', a: 'In the Instagram app, go to Settings > Accounts Center > Password and security > Recent emails > Emails from Instagram.' },
        { q: 'What if I already entered my password on a fake Instagram appeal link?', a: 'Immediately change your password in the official app, log out of unrecognized devices, and rotate your 2FA backup codes.' }
      ],
      relatedSlugs: [
        '/check/whatsapp-job-offer-scam',
        '/check/apple-id-icloud-suspension',
        '/check/receivecodes-com',
        '/tools/website-legitimacy-checker',
        '/tools/app-legitimacy-checker',
        '/report-scam'
      ]
    },
    {
      slug: 'india-post-tracking-sms',
      targetQuery: 'is india post address update sms real or scam',
      title: 'Is This India Post Consignment / Customs Address Update SMS Legit or a Scam? | IsThisScamOrReal.com',
      h1: 'Is This India Post Consignment / Customs Address Update SMS Legit or a Scam?',
      metaDesc: 'Received an SMS claiming your India Post parcel arrived at the warehouse with an incomplete address and asks for ₹25–₹1,999 fee? Verify official indiapost.gov.in rules.',
      entityName: 'India Post Delivery & Customs SMS',
      officialDomains: ['indiapost.gov.in'],
      verdictBadge: 'HIGH-VOLUME INDIA SMISHING SCAM',
      verdictClass: 'red',
      verdictSummary: 'PIB Fact Check and India Post have repeatedly confirmed that SMS messages claiming "Your India Post package reached the warehouse—update address and pay ₹25/₹99/₹1,999 via link" are 100% Fake Smishing Scams. Official India Post tracking works solely on https://www.indiapost.gov.in and never requests online card details via random SMS links.',
      checklist: [
        'Official .gov.in Domain: India Post operates strictly at indiapost.gov.in — NEVER indiapost-gov-track.top, indiaposst.xyz, or bit.ly.',
        'Never Pay Small Re-Delivery Fees Online: Asking for ₹25 or ₹100 by debit/credit card is a pretext to steal your card number and OTP for huge debits.',
        'Check Tracking Number Manually: Visit indiapost.gov.in directly and enter your 13-character consignment ID (e.g. EM123456789IN).',
        'No WhatsApp APK Links: India Post never sends parcel-tracking .apk files on WhatsApp.'
      ],
      howToVerify: 'Never tap links inside suspicious India Post SMS texts. Open https://www.indiapost.gov.in directly in your browser and enter your consignment number—if you didn’t order anything, simply delete and report the SMS.',
      redFlags: [
        'Sent from a normal 10-digit +91 mobile number or foreign +62 / +44 number.',
        'Link uses hyphenated lookalikes or non-.gov.in domains (.top, .in.net, .xyz, .cfd).',
        'Claims your parcel will be returned in 24–48 hours unless you enter card/UPI details.'
      ],
      whatToDo: [
        'Do NOT click the link or enter debit card, credit card, or UPI details.',
        'Report the SMS and sender on Chakshu (sancharsaathi.gov.in).',
        'If money was debited after entering an OTP, dial 1930 immediately and report at cybercrime.gov.in.'
      ],
      sampleToTest: 'India Post: Your package has arrived at the warehouse but cannot be delivered due to incomplete address. Update at https://indiapost-track-in.top',
      faqs: [
        { q: 'Does India Post ever send SMS links asking for ₹25 or ₹99 to update an address?', a: 'No. PIB Fact Check and India Post explicitly warn that India Post never sends SMS links requesting card payments or online address confirmation.' },
        { q: 'What is the only official India Post website?', a: 'https://www.indiapost.gov.in — always verify the domain ends in .gov.in.' },
        { q: 'Why did the scammer ask only for ₹25 when my bank lost ₹45,000?', a: 'Once you type your card number, CVV, and the OTP sent by the fraudster’s backend script, they process a massive debit or wallet top-up instead of ₹25.' },
        { q: 'Where do I report fake India Post texts in India?', a: 'Submit the suspected fraud SMS on the Chakshu portal at sancharsaathi.gov.in, and dial 1930 if financial loss happened.' }
      ],
      relatedSlugs: [
        '/check/usps-tracking-sms',
        '/check/fedex-dhl-customs-fee',
        '/check/bank-kyc-update-sms',
        '/tools/website-legitimacy-checker',
        '/tools/phishing-email-sms-checker',
        '/scam-alerts'
      ]
    }
  ];

  const GLOBAL_REPORTING_DIRECTORY = [
    {
      country: 'United States',
      flag: '🇺🇸',
      slug: 'usa',
      portals: [
        { name: 'FTC ReportFraud & Consumer Sentinel', url: 'https://reportfraud.ftc.gov', detail: 'Report fraud & inspect state-by-state fraud trend reports (Tableau/Consumer Sentinel).' },
        { name: 'FBI IC3 (Internet Crime Complaint Center)', url: 'https://www.ic3.gov', detail: 'File cybercrime, crypto fraud, BEC, and pig-butchering reports; publishes annual Internet Crime trends.' },
        { name: 'SMS Spam Shortcode: 7726', url: 'https://consumer.ftc.gov/articles/how-recognize-and-report-spam-text-messages', detail: 'Forward scam texts to 7726 (SPAM) across all major U.S. mobile carriers.' }
      ]
    },
    {
      country: 'India',
      flag: '🇮🇳',
      slug: 'india',
      portals: [
        { name: 'National Cybercrime Helpline 1930 & I4C', url: 'https://cybercrime.gov.in', detail: 'Dial 1930 immediately within the Golden Hour to freeze fraudulent bank/UPI transfers.' },
        { name: 'Chakshu — Sanchar Saathi', url: 'https://sancharsaathi.gov.in', detail: 'Report suspected fraud calls, WhatsApp messages, and phishing SMS headers directly to DoT.' },
        { name: 'RBI Sachet', url: 'https://sachet.rbi.org.in', detail: 'Check and report illegal financial/Ponzi apps and unauthorized loan schemes.' }
      ]
    },
    {
      country: 'United Kingdom',
      flag: '🇬🇧',
      slug: 'uk',
      portals: [
        { name: 'Action Fraud & NCSC', url: 'https://www.actionfraud.police.uk', detail: 'UK national fraud and cybercrime reporting centre (0300 123 2040).' },
        { name: 'NCSC Suspicious Email & Text: 7726 / report@phishing.gov.uk', url: 'https://www.ncsc.gov.uk/collection/phishing-scams', detail: 'Forward phishing emails to report@phishing.gov.uk and scam SMS texts to 7726.' }
      ]
    },
    {
      country: 'Canada',
      flag: '🇨🇦',
      slug: 'canada',
      portals: [
        { name: 'Canadian Anti-Fraud Centre (CAFC)', url: 'https://antifraudcentre-centreantifraude.ca', detail: 'National fraud statistics tracker & reporting line (1-888-495-8501).' }
      ]
    },
    {
      country: 'Australia',
      flag: '🇦🇺',
      slug: 'australia',
      portals: [
        { name: 'ACCC Scamwatch & National Anti-Scam Centre', url: 'https://www.scamwatch.gov.au', detail: 'Live national scam alert radar, monthly loss data, and reporting portal.' },
        { name: 'ReportCyber & IDCARE', url: 'https://www.cyber.gov.au/report-and-recover/report', detail: 'Cybercrime reporting and identity theft recovery support (IDCARE: 1800 595 160).' }
      ]
    },
    {
      country: 'European Union (Europol)',
      flag: '🇪🇺',
      slug: 'global',
      portals: [
        { name: 'Europol European Cybercrime Centre (EC3)', url: 'https://www.europol.europa.eu/report-a-crime/report-cybercrime-online', detail: 'Directory of official national cybercrime reporting portals across all EU member states.' }
      ]
    }
  ];

  // Deterministic 100% client-side analyzer used across /, /tools/*, and /check/*
  function analyzeScamInput(rawInput, mode) {
    const text = String(rawInput || '').trim();
    const lower = text.toLowerCase();
    const flags = [];
    let score = 12;
    let matchedLegit = null;
    let matchedBrandRule = null;

    if (!text) {
      return { score: 0, verdict: 'EMPTY', summary: 'Paste a URL, email sender, SMS, phone number, or app name first.', flags: [], matchedLegit: null };
    }

    // 1. Extract URLs / email domains / hostnames
    const extractedHosts = new Set();
    const urlMatches = text.match(/https?:\/\/[^\s"'<>)]+/gi) || [];
    urlMatches.forEach(u => {
      try {
        const parsed = new URL(u);
        if (parsed.hostname) extractedHosts.add(parsed.hostname.toLowerCase().replace(/^www\./, ''));
      } catch (e) {}
    });

    const emailMatches = text.match(/[a-z0-9._%+-]+@([a-z0-9.-]+\.[a-z]{2,})/gi) || [];
    emailMatches.forEach(em => {
      const dom = em.split('@')[1];
      if (dom) extractedHosts.add(dom.toLowerCase().replace(/^www\./, ''));
    });

    const bareDomMatches = text.match(/\b([a-z0-9-]{2,}\.(?:[a-z0-9-]{2,}\.)?(?:com|net|org|gov|edu|in|uk|au|ca|ae|pk|io|ai|co|top|xyz|cfd|icu|buzz|tk|ml|ga|cf|gq|click|loan|work|vip|club|support|monster|rest|cam|sbs|shop|sbi))\b/gi) || [];
    bareDomMatches.forEach(d => extractedHosts.add(d.toLowerCase().replace(/^www\./, '')));

    const hosts = Array.from(extractedHosts);

    function hostMatchesDomain(host, targetDom) {
      return host === targetDom || host.endsWith('.' + targetDom);
    }

    // 2. Cross-check against known legitimate & utility domains
    for (const host of hosts) {
      const legit = KNOWN_LEGIT_DOMAINS.find(item => hostMatchesDomain(host, item.domain));
      if (legit) {
        matchedLegit = legit;
      }
    }

    // 3. Structural URL checks
    if (/http:\/\//i.test(text)) {
      score += 18;
      flags.push({
        title: 'Unencrypted HTTP Link',
        desc: 'Uses plain http:// instead of HTTPS encryption—genuine banks, stores, and government portals enforce HTTPS.'
      });
    }
    if (/https?:\/\/\d{1,3}(?:\.\d{1,3}){3}/i.test(text)) {
      score += 42;
      flags.push({
        title: 'Direct IP Address URL',
        desc: 'Links directly to a raw numeric IP address rather than a registered domain name—a strong malware/phishing indicator.'
      });
    }
    if (/https?:\/\/[^/\s]+@/i.test(text)) {
      score += 45;
      flags.push({
        title: 'Credential-Masking "@" Redirect in URL',
        desc: 'Contains an @ symbol inside the URL path to hide the true destination server after the @ sign.'
      });
    }
    if (/xn--/i.test(text)) {
      score += 38;
      flags.push({
        title: 'Punycode / Homograph Spoofing Domain',
        desc: 'Contains xn-- encoded characters often used to imitate Latin letters with lookalike Unicode symbols.'
      });
    }

    // 4. Shorteners, high-risk TLDs, subdomain depth & hyphen stuffing
    let hasShortener = false;
    let hasHighRiskTld = false;
    let hasBrandImpersonation = false;

    for (const host of hosts) {
      if (SHORTENER_DOMAINS.some(s => host === s || host.endsWith('.' + s))) {
        hasShortener = true;
      }
      if (HIGH_RISK_TLDS.some(tld => host.endsWith(tld))) {
        hasHighRiskTld = true;
      }
      const labels = host.split('.');
      if (labels.length >= 4 && !matchedLegit) {
        score += 22;
        flags.push({
          title: 'Deep / Anomalous Subdomain Nesting',
          desc: `Hostname "${host}" stacks multiple subdomains to bury the real registered domain.`
        });
      }
      if ((host.match(/-/g) || []).length >= 3) {
        score += 24;
        flags.push({
          title: 'Heavy Hyphenated Spoof Pattern',
          desc: `Hostname "${host}" combines multiple hyphens (e.g. brand-verify-alert), a common phishing registration pattern.`
        });
      }

      // Check brand impersonation when host is NOT in that brand's official list
      for (const rule of BRAND_IMPERSONATION_RULES) {
        if (rule.tokens.some(tok => host.includes(tok))) {
          const isOfficial = rule.official.some(off => hostMatchesDomain(host, off));
          if (!isOfficial) {
            hasBrandImpersonation = true;
            matchedBrandRule = rule;
            score += 45;
            flags.push({
              title: `Lookalike ${rule.brand} Domain Impersonation`,
              desc: `"${host}" references ${rule.brand} but does not match official domain(s): ${rule.official.join(', ')}.`
            });
          }
        }
      }
    }

    if (hasShortener) {
      score += 30;
      flags.push({
        title: 'Obscured Shortened URL',
        desc: 'Shortened links (bit.ly, tinyurl, etc.) conceal the real destination website from recipients.'
      });
    }
    if (hasHighRiskTld) {
      score += 34;
      flags.push({
        title: 'Disposable / High-Abuse TLD',
        desc: 'Uses a low-cost TLD (.top, .xyz, .cfd, .icu, .vip, .support) heavily exploited by smishing and fake-shop campaigns.'
      });
    }

    // 5. Credential, Urgency, Upfront Fee, App/Malware & High-Risk Channel Patterns
    if (/\b(otp|cvv|pin|password|passcode|aadhaar|ssn|seed phrase|recovery phrase|private key|netbanking id)\b/i.test(text)) {
      score += 34;
      flags.push({
        title: 'Requests Confidential Codes / Credentials',
        desc: 'Mentions or asks for OTPs, bank PINs, CVV, Aadhaar/SSN, or crypto wallet recovery phrases.'
      });
    }
    if (/\b(urgent|24 hours|12 hours|within \d+ hours|tonight|immediately|suspend|suspended|blocked|frozen|disconnected|arrest warrant|warrant|legal penalty|midnight)\b/i.test(text)) {
      score += 28;
      flags.push({
        title: 'Manufactured Panic & Urgency',
        desc: 'Creates artificial countdown threats (suspension, power cut, legal fine, or warrant) to rush victims.'
      });
    }
    if (/\b(customs|parcel|warehouse|unpaid toll|late fee|duty fee|registration fee|security deposit|prepaid task|welfare task|guaranteed|500%|300%|daily profit|gift card|apple card)\b/i.test(text)) {
      score += 32;
      flags.push({
        title: 'Upfront Fee, Customs/Toll Lure, or Guaranteed Profit',
        desc: 'Matches advance-fee, parcel/toll smishing, prepaid task, or unrealistic guaranteed-return investment scripts.'
      });
    }
    if (/(\.apk\b|\binstall unknown\b|\bmod apk\b|\bcracked\b)/i.test(text)) {
      score += 46;
      flags.push({
        title: 'Sideloaded APK / Untrusted App File',
        desc: 'Pushes an Android .apk or modded installer outside Google Play / Apple App Store—a primary bank-OTP trojan vector.'
      });
    }
    if (/(\banydesk\b|\bteamviewer\b|\bquicksupport\b|\brustdesk\b|\bscreen share\b|\baccessibility service\b)/i.test(text)) {
      score += 42;
      flags.push({
        title: 'Remote Screen-Access App Risk',
        desc: 'Requests remote screen control (AnyDesk, TeamViewer, RustDesk) or Accessibility permissions commonly abused to hijack banking OTPs.'
      });
    }
    if (/(\btelegram\b|\byoutube\b.*\blike\b|\bwhatsapp mentor\b|\+92|\+84|\+62|\+234|\bkindly\b)/i.test(text)) {
      score += 24;
      flags.push({
        title: 'Shady Off-Platform Channel or Task Script',
        desc: 'Redirects users to unverified Telegram/WhatsApp handlers or uses high-risk international/task-scam phrasing.'
      });
    }
    if (mode === 'crypto' && /\b(roi|quant|arbitrage|vip signal|liquidity|withdraw tax|aml fee|usdt)\b/i.test(text)) {
      score += 28;
      flags.push({
        title: 'Crypto / Withdrawal-Fee Trap Language',
        desc: 'Contains terms common to Pig Butchering trading platforms and fraudulent withdrawal-tax blocks.'
      });
    }

    // 6. Calibrate verdict fairly — never falsely accuse verified official domains with zero red flags
    if (matchedLegit && flags.length === 0) {
      if (matchedLegit.status === 'caution-utility') {
        score = 48;
      } else {
        score = 10;
      }
    } else if (flags.length === 0) {
      // Check bare app/company query without URL or red flags
      score = 18;
    } else if (flags.length >= 2 || hasBrandImpersonation || score >= 75) {
      score = Math.min(99, Math.max(82, score));
    } else {
      score = Math.min(72, Math.max(46, score));
    }

    let verdict = 'LOW RISK';
    let summary = 'No obvious scam patterns found in this input, though you should always confirm unknown senders independently.';
    if (score >= 70) {
      verdict = 'HIGH RISK';
      summary = 'Strong phishing, impersonation, or scam indicators detected. Do NOT click links, install files, or send money/codes.';
    } else if (score >= 40) {
      verdict = 'MODERATE CAUTION';
      summary = matchedLegit && matchedLegit.status === 'caution-utility'
        ? matchedLegit.note
        : 'Suspicious or privacy-sensitive signals detected. Verify independently via the organization’s official website before acting.';
    } else if (matchedLegit) {
      verdict = 'VERIFIED OFFICIAL DOMAIN';
      summary = `${matchedLegit.owner}: ${matchedLegit.note}`;
    }

    const guideSlug = (matchedBrandRule && matchedBrandRule.checkSlug)
      ? matchedBrandRule.checkSlug
      : (matchedLegit && matchedLegit.checkSlug ? matchedLegit.checkSlug : '');

    return {
      score,
      verdict,
      summary,
      flags,
      hosts,
      matchedLegit,
      matchedBrandRule,
      guideSlug
    };
  }

  const exported = {
    KNOWN_LEGIT_DOMAINS,
    HIGH_RISK_TLDS,
    SHORTENER_DOMAINS,
    BRAND_IMPERSONATION_RULES,
    TOOLS_HUB_PAGES,
    DOMAIN_CHECK_GUIDES,
    GLOBAL_REPORTING_DIRECTORY,
    analyzeScamInput
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = exported;
  }
  if (root && typeof root === 'object') {
    root.SCAM_INTEL_DATA = exported;
    root.analyzeScamInput = analyzeScamInput;
  }
})(typeof window !== 'undefined' ? window : globalThis);
