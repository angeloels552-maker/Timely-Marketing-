# Marketing Business Website

A simple one-page website for a marketing business. Plain HTML, CSS and JavaScript, with no build step and no dependencies.

## Files

| File | Purpose |
|------|---------|
| `index.html` | Page content: hero, services, process, results, contact form |
| `style.css` | All styling, including light and dark mode |
| `script.js` | Footer year and contact form behaviour |

## Run it locally

Open `index.html` in any browser. That's it.

## Customise it

1. **Brand name:** replace "Your Brand" in `index.html` (header logo, footer, page title).
2. **Text:** edit the hero, services, process and results sections in `index.html`. The numbers in "Results" are examples, so replace them with real figures.
3. **Colours:** change the variables at the top of `style.css`. `--accent` is the main brand colour.
4. **Contact details:** add your email, phone and social links to the contact section.

## Make the contact form work

The form currently shows a thank-you message but does not send anything. Before going live, connect it to a form service (for example Formspree or Netlify Forms) or your own backend. The place to do this is marked with a `TODO` in `script.js`.

## Put it online

Upload the three files to any static host, such as Netlify, Vercel, GitHub Pages or your own web hosting, and point your domain at it. Keep all three files in the same folder.

## Next steps

- Add a logo and favicon
- Add client testimonials and case studies
- Add a pricing or portfolio page
- Add analytics to track visitors
