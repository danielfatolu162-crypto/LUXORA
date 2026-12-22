# LUXORA
An interactive furniture showroom in plain HTML, CSS and JavaScript. One fixed stage, with panels instead of scrolling pages.

## Run
Open `index.html`, or use the VS Code Live Server extension.

## Structure
- `css/style.css`: tokens, components, layout
- `css/animation.css`: loader, entrance, hotspot pulse, reduced motion
- `css/responsive.css`: tablet and desktop
- `js/app.js`: all interactions

## Images (add to `assets/`)
`showroom-living.png`, `sofa.png`, `chair.png`, and optionally `showroom-bedroom.png`, `showroom-dining.png`, `showroom-office.png`, `showroom-outdoor.png`. Wide images around 2400px work best.

## Controls
Keys 1–5 switch rooms, C opens the cart, D the design studio, A the assistant, Esc closes.

## Demo limits
The assistant is keyword-based. Checkout, quotes and favourites are not saved or sent anywhere. All hotspots show the Aura Lounge Chair.

## Minify HTML for release
`npx html-minifier-terser --collapse-whitespace --remove-comments index.html -o index.min.html`