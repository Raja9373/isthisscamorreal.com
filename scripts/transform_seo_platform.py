import os
import re
import json
import xml.etree.ElementTree as ET

ROOT = "/app/applet" if os.path.exists("/app/applet/index.html") else "."

# 1. Load scams from /public/scams-data.js
scams_js_path = os.path.join(ROOT, "public", "scams-data.js")
with open(scams_js_path, "r", encoding="utf-8") as f:
    scams_js_content = f.read()

# Extract GLOBAL_SCAMS_DATABASE array
match_db = re.search(r"window\.GLOBAL_SCAMS_DATABASE\s*=\s*(\[\s*\{.*?\}\s*\]);", scams_js_content, re.DOTALL)
if not match_db:
    raise RuntimeError("Could not parse window.GLOBAL_SCAMS_DATABASE from public/scams-data.js")

scams_list = json.loads(match_db.group(1))
print(f"Loaded {len(scams_list)} scams from public/scams-data.js")

match_cat = re.search(r"window\.SCAMPEDIA_CATEGORIES\s*=\s*(\[\s*\{.*?\}\s*\]);", scams_js_content, re.DOTALL)
categories_list = json.loads(match_cat.group(1)) if match_cat else []
print(f"Loaded {len(categories_list)} categories from public/scams-data.js")

# 2. Generate Sitemaps (sitemap-pages.xml, sitemap-scams.xml, sitemap-index.xml, sitemap.xml)
BASE_URL = "https://www.isthisscamorreal.com"
TODAY = "2026-12-18"

core_and_tool_pages = [
    ("/", "daily", "1.0"),
    ("/scam-alerts", "daily", "0.90"),
    ("/report-scam", "weekly", "0.85"),
    ("/scam-database", "daily", "0.95"),
    ("/how-to-check-scam", "weekly", "0.90"),
    ("/blog", "weekly", "0.90"),
    ("/link-checker", "weekly", "0.90"),
    ("/number-lookup", "weekly", "0.90"),
    ("/email-checker", "weekly", "0.90"),
    ("/job-checker", "weekly", "0.90"),
    ("/crypto-checker", "weekly", "0.85"),
    ("/shop-checker", "weekly", "0.85"),
    ("/free-tools", "weekly", "0.85"),
    ("/about", "monthly", "0.75"),
    ("/privacy-policy", "monthly", "0.60"),
    ("/terms", "monthly", "0.60"),
]

programmatic_tool_pages = [
    ("/tools/website-legitimacy-checker", "weekly", "0.90"),
    ("/tools/phishing-email-sms-checker", "weekly", "0.90"),
    ("/tools/app-legitimacy-checker", "weekly", "0.90"),
    ("/tools/crypto-investment-scam-checker", "weekly", "0.90"),
]

domain_check_guide_pages = [
    ("/check/public-govdelivery-com", "weekly", "0.85"),
    ("/check/cityofalbany-public-govdelivery-com", "weekly", "0.85"),
    ("/check/erstatement-com", "weekly", "0.85"),
    ("/check/receivecodes-com", "weekly", "0.85"),
    ("/check/mycheckfree-com", "weekly", "0.85"),
    ("/check/noreply-docusign", "weekly", "0.85"),
    ("/check/usps-tracking-sms", "weekly", "0.85"),
    ("/check/amazon-account-alert", "weekly", "0.85"),
    ("/check/paypal-service-email", "weekly", "0.85"),
    ("/check/irs-tax-notice-scam", "weekly", "0.85"),
    ("/check/whatsapp-job-offer-scam", "weekly", "0.85"),
    ("/check/telegram-prepaid-task-scam", "weekly", "0.85"),
    ("/check/fedex-dhl-customs-fee", "weekly", "0.85"),
    ("/check/apple-id-icloud-suspension", "weekly", "0.85"),
    ("/check/microsoft-security-alert", "weekly", "0.85"),
    ("/check/netflix-billing-update", "weekly", "0.85"),
    ("/check/bank-kyc-update-sms", "weekly", "0.85"),
    ("/check/geek-squad-mcafee-invoice", "weekly", "0.85"),
    ("/check/toll-road-unpaid-text", "weekly", "0.85"),
    ("/check/instagram-verified-copyright-dm", "weekly", "0.85"),
    ("/check/india-post-tracking-sms", "weekly", "0.85"),
]

category_pages = [
    (f"/category/{c['slug']}", "weekly", "0.85") for c in categories_list
]

country_pages = [
    ("/country/india", "weekly", "0.85"),
    ("/country/usa", "weekly", "0.85"),
    ("/country/uk", "weekly", "0.85"),
    ("/country/australia", "weekly", "0.80"),
    ("/country/canada", "weekly", "0.80"),
    ("/country/pakistan", "weekly", "0.80"),
    ("/country/uae", "weekly", "0.80"),
    ("/country/global", "weekly", "0.80"),
]

def build_urlset_xml(entries, include_hreflang=False):
    lines = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
        '        xmlns:xhtml="http://www.w3.org/1999/xhtml">'
    ]
    for path, freq, prio in entries:
        loc = f"{BASE_URL}{path}"
        lines.append("  <url>")
        lines.append(f"    <loc>{loc}</loc>")
        lines.append(f"    <lastmod>{TODAY}</lastmod>")
        lines.append(f"    <changefreq>{freq}</changefreq>")
        lines.append(f"    <priority>{prio}</priority>")
        if include_hreflang and path == "/":
            lines.append(f'    <xhtml:link rel="alternate" hreflang="en" href="{BASE_URL}/" />')
            lines.append(f'    <xhtml:link rel="alternate" hreflang="hi" href="{BASE_URL}/?lang=hi" />')
            lines.append(f'    <xhtml:link rel="alternate" hreflang="ur" href="{BASE_URL}/?lang=ur" />')
            lines.append(f'    <xhtml:link rel="alternate" hreflang="x-default" href="{BASE_URL}/" />')
        lines.append("  </url>")
    lines.append("</urlset>")
    return "\n".join(lines) + "\n"

pages_entries = core_and_tool_pages + programmatic_tool_pages + domain_check_guide_pages + category_pages + country_pages
scam_entries = []
seen_slugs = set()
for s in scams_list:
    slug = s.get("slug", "").strip()
    if slug and slug not in seen_slugs:
        seen_slugs.add(slug)
        prio = "0.80" if s.get("isLatest") or str(s.get("year")) == "2026" else "0.75"
        scam_entries.append((f"/scam/{slug}", "weekly", prio))

sitemap_pages_xml = build_urlset_xml(pages_entries, include_hreflang=True)
sitemap_scams_xml = build_urlset_xml(scam_entries, include_hreflang=False)
sitemap_all_xml = build_urlset_xml(pages_entries + scam_entries, include_hreflang=True)

sitemap_index_xml = f"""<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>{BASE_URL}/sitemap-pages.xml</loc>
    <lastmod>{TODAY}</lastmod>
  </sitemap>
  <sitemap>
    <loc>{BASE_URL}/sitemap-scams.xml</loc>
    <lastmod>{TODAY}</lastmod>
  </sitemap>
</sitemapindex>
"""

for fname, content in [
    ("sitemap-pages.xml", sitemap_pages_xml),
    ("sitemap-scams.xml", sitemap_scams_xml),
    ("sitemap-index.xml", sitemap_index_xml),
    ("sitemap.xml", sitemap_all_xml),
]:
    out_path = os.path.join(ROOT, "public", fname)
    with open(out_path, "w", encoding="utf-8") as f:
        f.write(content)
    # Validate XML
    ET.fromstring(content)
    print(f"Wrote and validated {fname}")

print(f"Total clean indexable URLs in sitemap.xml: {len(pages_entries) + len(scam_entries)}")

# 3. Update robots.txt
robots_txt = f"""# robots.txt for IsThisScamOrReal.com
# Global Free Scam Checker & World Scampedia (300+ Verified Scams)

User-agent: *
Allow: /
Disallow: /api/
Disallow: /admin

User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Applebot
Allow: /

Sitemap: {BASE_URL}/sitemap.xml
Sitemap: {BASE_URL}/sitemap-index.xml
"""
with open(os.path.join(ROOT, "public", "robots.txt"), "w", encoding="utf-8") as f:
    f.write(robots_txt)
print("Updated public/robots.txt")
