# Tamil Aari Designning Studio

A responsive, five-page portfolio built with HTML, CSS and JavaScript.

## Open the site

Open `index.html` in a browser. Keep the other HTML files, CSS, JavaScript and the `assets` folder together when publishing to a static web host.

## Add business details

Edit `site-data.js` and enter your verified phone number, email and WhatsApp number. Use the international country code for WhatsApp, for example `919XXXXXXXXX`. Once configured, the enquiry form offers a link to send by WhatsApp or email. Without contact details, visitors can prepare and copy an enquiry.

Add genuine, permission-based client reviews to the `reviews` array using objects with `name` and `text` fields. Reviews submitted through the website are stored only in the visitor’s browser. Shared online reviews require a backend or a review service.

## Update the portfolio

The included artwork is original illustrative sample content. Replace it with your own work as needed. The page content and gallery entries are in `build-site.js`. Update the corresponding image paths and descriptions there and in the catalog in `script.js`. The generated page files can also be edited directly.

To regenerate the five HTML pages after editing `build-site.js`, run `node build-site.js`. The included `make-art.js` generates the embroidery illustrations in `assets` and can be run with Node.js.

The supplied logo is saved as `assets/tamil-aari-emerald-logo.png` and appears in the navigation, About page and business card. It also serves as the browser icon.
