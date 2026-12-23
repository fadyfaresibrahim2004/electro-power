# ElectroPower — Industrial Pumping Solutions

A corporate catalogue and quote-request site for **ElectroPower1960**, an industrial pumping and firefighting equipment distributor serving Egypt and the Middle East.

Built as a static, dependency-free front end: no framework, no build step, no bundler. Open `index.html` and it runs.

## What it does

- **Product catalogue** across six categories — pumps, blowers, fire systems — from manufacturers including ETNA, BELLIN, Investa, FPZ, ROTOFLOID and GÜÇÜM.
- **Two-axis filtering**: category and brand pills filter the catalogue live, with an "All" reset on each axis.
- **Quote request (RFQ) cart**: add any number of products from the catalogue, the header counter tracks total quantity, and a modal lists the cart contents behind a request form.
- **Dark / light mode** that follows the device on first visit and remembers the choice in `localStorage`.
- **Responsive layout** — single column on mobile, three-up grid on desktop.

## Stack

| Layer | Choice |
| --- | --- |
| Markup | HTML5, two pages (`index.html`, `product.html`) |
| Styling | Hand-written CSS3, custom properties for theming, no preprocessor |
| Behaviour | Vanilla JavaScript, no libraries |
| Assets | Local images under `assets/img/` |

No backend: the RFQ form is client-side only. Wiring it to an inbox or CRM is the obvious next step.

## Structure

```
index.html        landing page: hero, about, categories, industries, contact
product.html      the catalogue, with filtering and the RFQ cart
styles.css        all styling, including the dark theme
script.js         theme toggle, filters, cart state, modal
assets/img/       product imagery
```

## Running it

```bash
git clone <repo-url>
cd electro-power
open index.html
```

Or serve it locally:

```bash
python3 -m http.server 8000
```

## Notes

Product photography belongs to the respective manufacturers and is used here for catalogue display.
