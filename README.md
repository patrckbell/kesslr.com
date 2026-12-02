# Kronus site

Serve this folder on a static web host with directory index support. The homepage uses `index.html`, About leads to `thesis/index.html` at `/thesis/`, and Careers uses `careers/index.html` at `/careers/`. For local testing, run `node work/kronus-preview.mjs` from the workspace root and open `http://127.0.0.1:43826/`.

## Design system

| Element | Treatment |
| --- | --- |
| Grid | Continuous frame rules, shared content insets and viewport-wide dividers after the hero, technology, thesis and investors. The three software cards share a row on desktop and stack on narrow screens. Each reserves space for a graphic between the title and description. |
| Display | Season Mix Trial Regular for page and section headings, with Public Sans for individual product titles. |
| Body | Public Sans Light for body copy, figure labels and the closing card titles and descriptions. |
| Navigation | IBM Plex Mono Regular for navigation, text links, status and investor labels. |
| Colour | White `#FFFFFF`, black `#000000` and grey `#606060`. Kronus blue `#1656FB` marks interactive states and the software production curve. |
| Figure | The assurance-gap graph uses a light square grid, qualitative axes and a compact legend. It draws once when its midpoint comes into view and sits below the thesis copy on narrower screens. |
| Interaction | The hero uses a stepped text reveal and product names type in as they enter view. Product cards subtly darken on hover. Fine pointers use a contrast-adaptive reticle that opens into corner brackets over controls. |

The shared CSS properties and the `.frame` and `.inset` styles carry across all three pages. The Technology link goes to Our software. `home.js` handles the dialogs. `motion.js` animates the heroes, assurance graphs and homepage hiring banner, inspired by Yousuf Soomro’s [Pixel Reveal demo](https://pixel-text-reveal.vercel.app/). The careers copy and Ashby links live in `careers/index.html`. `careers.js` runs the directional row-marker animation.

## Before publication

- Confirm the final investor attributions, including the public wording for the Tim Davis / Modular asset.
- Connect the dedicated product pages when they become available. About and Read the Thesis lead to the same article. The header contact link and Discuss your system open the same contact form, which prepares an email draft to `info@kronus.io`. View open roles links to the Careers page.
- Confirm webfont publication rights for Season Mix Trial Regular and Medium.
