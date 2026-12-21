# Prototype Handoff

## Source of truth

- Brand identity: `academy-brand/01-logo/` and `03-brand-kit/`
- Social assets: `academy-brand/02-banners-and-social/`
- Package inserts: `academy-brand/04-packaging/`
- Components and tokens: `academy-brand/05-design-system/`
- Storefront: `academy-brand/06-website/`
- Clickable entry point: `academy-brand/07-prototype/prototype.html`

## Implementation notes

The storefront is static HTML/CSS/JavaScript. Add-to-bag count is a local demonstration; contact form validation is client-side only. No order, payment or customer data is sent to a service.

## Preview

Open `academy-brand/07-prototype/prototype.html` in a browser, or serve the repository root with `py -m http.server 8000` on Windows or `python3 -m http.server 8000` on macOS/Linux.

Production needs a real catalogue and inventory, validated product details, secure checkout, shipping and returns rules, and appropriate privacy handling.
