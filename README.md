# shavedyak.io

The Shaved Yak website: plain HTML, CSS and JavaScript with no build step, served by GitHub Pages from `main`.

- `index.html`, `services.html`, `about-us.html`, `404.html`: the pages
- `css/site.css`: styles; `css/fonts.css`: self-hosted fonts
- `js/contact-form.js`: sends the contact form through Formspree; the form ID is in each page's `<form action>`
- `js/webflow.*.js`: menu, accordion and scroll animations carried over from the original site

Preview locally with `python3 -m http.server` and open http://localhost:8000.
