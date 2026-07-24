# Arrowhead CU Info — Unofficial Reference Site

A static, multi-page informational website about **Arrowhead Credit Union**
([arrowheadcu.org](https://www.arrowheadcu.org)), built from the original
`index.html` design in `arrowheadcu.zip` while preserving its style and structure.

> **Disclaimer:** This is an independent, **unofficial** advertising and
> informational reference site. It references the brand "Arrowhead Credit Union" /
> "Arrowheadcu" for identification only and is **not** an official partner,
> affiliate, or agent of Arrowhead Credit Union. All trademarks belong to their
> respective owners. For official services, visit
> [arrowheadcu.org](https://www.arrowheadcu.org).

## Running locally

It's a plain static site — no build step. Serve the folder with any static server:

```bash
python3 -m http.server 8000
# then open http://localhost:8000/index.html
```

## Structure

- `index.html` — landing page (hero, accounts, Financial Suite links, lending, metrics, FAQ, footer)
- `theme.css` — shared compiled design system (colors, components, utilities) extracted from the original page
- `css2.css` / `css2-1.css` — font declarations
- `script.js` — shared behaviour: FAQ accordion, mobile menu, smooth anchors, dynamic footer year

### Content pages

`membership.html`, `become-a-member.html`, `membership-eligibility.html`,
`discounts.html`, `digital-banking.html`, `fees.html`, `fraud-text-alerts.html`,
`financial-planning.html`, `about-arrowhead.html`, `locations.html` (Branch &
ATM locations), and `contact.html` (phone, email, mailing address and official
social media links).

All pages share the same navbar and footer and link to one another, including
from the **Financial Suite** section on the home page.