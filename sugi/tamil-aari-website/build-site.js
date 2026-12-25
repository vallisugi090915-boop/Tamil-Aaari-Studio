// Run with Node.js to regenerate the five static HTML pages.
const fs = require("fs");
const pages = [
  ["index.html", "Home"], ["about.html", "About Us"],
  ["models.html", "Models"], ["design.html", "Design"], ["services.html", "Services"]
];
const mark = '<svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><g stroke="currentColor" stroke-width="1.5">' +
  Array.from({length: 8}, (_, i) => '<ellipse cx="24" cy="15" rx="4.2" ry="9" transform="rotate(' + i*45 + ' 24 24)"/>').join("") +
  '<circle cx="24" cy="24" r="4"/><circle cx="24" cy="24" r="22"/></g></svg>';
function header(file) {
  return '<a class="skip" href="#main">Skip to content</a><header class="site-header"><div class="header-inner">' +
    '<a class="brand" href="index.html" aria-label="Tamil Aari Designning Studio home"><img class="brand-logo" src="assets/tamil-aari-emerald-logo.png" alt=""><span class="brand-name">TAMIL AARI<small>DESIGNNING STUDIO</small></span></a>' +
    '<button class="menu-toggle" type="button" aria-label="Open navigation" aria-expanded="false" aria-controls="navigation"><span></span><span></span><span></span></button>' +
    '<nav id="navigation" aria-label="Main navigation">' + pages.map(([url, label]) =>
      '<a href="' + url + '"' + (url === file ? ' aria-current="page"' : '') + '>' + label + '</a>').join("") +
    '<a class="nav-contact" href="index.html#contact">Contact <span aria-hidden="true">↗</span></a></nav></div></header>';
}
const works = [
  ["bridal", "Bridal Bloom", "Bridal", "Floral motifs and warm metallic accents inspired by bridal blouse crafting."],
  ["botanical", "Botanical Threads", "Floral", "A soft palette of botanical motifs with delicate leaf and petal detailing."],
  ["heritage", "Heritage Gold", "Traditional", "Gold-toned floral crafting inspired by traditional ornament."],
  ["detail", "Rose Stitch", "Floral", "Layered rose-toned petals with fine thread detailing."]
];
const models = [
  ["model-bridal", "Bridal Blouse", "Bridal", "A deep neckline with floral crafting and a detailed hem."],
  ["model-festive", "Festive Blouse", "Traditional", "A jewel-toned blouse concept with gold-inspired borders."],
  ["model-modern", "Contemporary Blouse", "Contemporary", "A clean silhouette with a soft palette and scattered floral accents."]
];
function card(item, group) {
  const [image, name, category, description] = item;
  return '<article class="work-card" data-category="' + category + '"><button class="work-image" type="button" data-work="' + image + '" aria-label="View ' + name + '"><img src="assets/' + image + '.svg" alt="' + name + ' crafting illustration" loading="lazy"><span class="image-arrow" aria-hidden="true">↗</span></button>' +
    '<div class="card-copy"><span class="card-tag">' + category + ' · ' + group + '</span><h3>' + name + '</h3><p>' + description + '</p></div></article>';
}
function heading(kicker, title, copy) {
  return '<div class="section-heading"><div class="eyebrow"><i></i>' + kicker + '</div><h2>' + title + '</h2>' + (copy ? '<p>' + copy + '</p>' : '') + '</div>';
}
function intro(kicker, title, copy) {
  return '<section class="page-intro"><div class="container"><div class="eyebrow"><i></i>' + kicker + '</div><h1>' + title + '</h1><p>' + copy + '</p></div></section>';
}
function cta() {
  return '<section class="cta-band"><div class="container cta-inner"><div><div class="eyebrow"><i></i>LET’S CREATE</div><h2>Have a design in mind?</h2><p>Share your ideas for your next crafting project.</p></div><a class="button" href="index.html#contact">Get in touch <span>↗</span></a></div></section>';
}
const contact = '<section class="contact-section section" id="contact"><div class="container contact-grid"><div>' +
  heading("CONTACT", "Let’s discuss your design.", "Tell us what you have in mind for your next Aari crafting project.") +
  '<div class="business-card"><img class="business-logo" src="assets/tamil-aari-emerald-logo.png" alt=""><div><strong>TAMIL AARI DESIGNNING STUDIO</strong><span>Aari crafting studio</span><small>Tamil Aari Designer</small><a class="card-phone" href="tel:+919345846753">9345846753</a></div></div>' +
  '<a class="text-link" href="https://www.google.com/maps/search/?api=1&amp;query=Papanasam%2C%20Tamil%20Nadu" target="_blank" rel="noopener noreferrer">Explore Papanasam on Maps ↗</a><div id="contact-details"></div></div>' +
  '<form id="enquiry-form"><h3>Project enquiry</h3><label for="client-name">Your name</label><input id="client-name" name="name" required placeholder="Enter your name">' +
  '<label for="client-phone">Phone number</label><input id="client-phone" name="phone" type="tel" required placeholder="Enter your phone number">' +
  '<label for="project">Project type</label><select id="project" name="project"><option>General enquiry</option><option>Bridal crafting</option><option>Blouse design</option><option>Custom design</option><option>Other</option></select>' +
  '<label for="message">Your ideas</label><textarea id="message" name="message" rows="4" required placeholder="Describe your design, occasion and timeline"></textarea>' +
  '<button class="button" type="submit">Send via WhatsApp <span>↗</span></button><p class="note">WhatsApp will open with your enquiry. Tap Send to share it with Tamil Aari Designer.</p><p id="enquiry-status" role="status"></p></form></div></section>';
const review = '<section class="review-section section" id="reviews"><div class="container">' +
  heading("REVIEWS", "Client reviews", "Share your experience with the studio.") +
  '<div id="review-list" class="review-list"></div><button class="text-link" id="review-open" type="button">Write a review →</button>' +
  '<p class="note">Reviews entered here are saved on this device.</p></div></section>';
const home = '<section class="hero"><div class="container hero-inner"><div class="hero-copy"><div class="eyebrow"><i></i> AARI CRAFTING STUDIO</div>' +
  '<h1>Thread by thread,<br><em>artfully crafted.</em></h1><p>Discover the beauty of Aari crafting through intricate motifs, thoughtful designs and timeless blouse styles.</p>' +
  '<div class="hero-actions"><a class="button" href="design.html">Explore designs <span>↗</span></a><a class="button secondary" href="index.html#contact">Enquire now <span>→</span></a></div>' +
  '<div class="hero-location"><span aria-hidden="true">⌖</span> Based in Papanasam, Tamil Nadu</div></div>' +
  '<div class="hero-visual"><div class="hero-frame"><img src="assets/hero.svg" alt="Illustrated floral Aari crafting in a wooden hoop on burgundy fabric"></div>' +
  '<div class="art-label"><span class="label-mark">' + mark + '</span><span><b>Floral Aari</b><small>Studio illustration</small></span></div></div></div></section>' +
  '<div class="craft-strip"><div class="container strip-inner"><span>✧ <b>Handcrafted detail</b></span><span>✿ <b>Floral motifs</b></span><span>◇ <b>Custom designs</b></span></div></div>' +
  '<section class="section featured"><div class="container"><div class="heading-row">' +
  heading("PORTFOLIO", "Selected designs", "A look at the textures and palettes that inspire our work.") +
  '<a class="text-link" href="design.html">View all designs →</a></div><div class="work-grid">' +
  works.slice(0,3).map(w => card(w, "Design")).join("") + '</div></div></section>' + review + contact;
const about = intro("ABOUT US", "A studio rooted in craft.", "Meet Tamil Aari Designning Studio, an crafting studio based in Papanasam.") +
  '<section class="section"><div class="container about-grid"><div class="about-art"><img class="profile-logo" src="assets/tamil-aari-emerald-logo.png" alt="Tamil Aari Designning Studio logo, since 2012">' +
  '</div><div>' +
  heading("OUR STORY", "The studio", "Tamil Aari Designning Studio celebrates the intricate character of Aari crafting.") +
  '<p>Our portfolio brings together floral motifs, traditional gold-inspired detailing and contemporary blouse concepts. Each project begins with a conversation about your occasion, colours and preferred style.</p>' +
  '<a class="text-link" href="services.html">Explore our services →</a></div></div></section>' + cta();
const modelPage = intro("BLOUSE MODELS", "Blouse style collection", "Explore illustrated blouse concepts for bridal, festive and contemporary occasions.") +
  '<section class="section"><div class="container"><div class="work-grid">' + models.map(w => card(w, "Model")).join("") + '</div></div></section>' + cta();
const designPage = intro("DESIGN PORTFOLIO", "Crafting designs", "Browse a collection of illustrated Aari motifs and colour inspirations.") +
  '<section class="section"><div class="container"><div class="filters" aria-label="Filter designs">' +
  ["All", "Bridal", "Floral", "Traditional"].map((f,i) => '<button type="button" data-filter="' + f + '" aria-pressed="' + (i===0) + '">' + f + '</button>').join("") +
  '</div><div class="work-grid">' + works.map(w => card(w, "Design")).join("") + '</div></div></section>' + cta();
const services = [
  ["Bridal Aari crafting", "Floral and ornament-inspired detailing for bridal blouse projects."],
  ["Blouse design", "Neckline, sleeve and border concepts tailored to your preferred look."],
  ["Custom motifs", "Personalised floral and traditional motifs developed around your ideas."],
  ["Festive crafting", "Decorative crafting concepts for celebrations and special occasions."]
];
const servicePage = intro("OUR SERVICES", "Crafting services", "Discuss your occasion and design preferences with the studio.") +
  '<section class="section"><div class="container service-grid">' + services.map(([name, desc], i) =>
    '<article class="service-card"><span class="service-number">0' + (i+1) + '</span><h2>' + name + '</h2><p>' + desc + '</p>' +
    '<a class="text-link" href="index.html#contact" data-project="' + name + '">Enquire about this service →</a></article>').join("") + '</div></section>' + cta();
const footer = '<footer><div class="container footer-inner"><div><strong>TAMIL AARI DESIGNNING STUDIO</strong><p>Aari crafting studio · Papanasam</p></div>' +
  '<div class="footer-links"><a href="about.html">About</a><a href="design.html">Designs</a><a href="index.html#contact">Contact</a></div>' +
  '<small>© <span id="year">2026</span> Tamil Aari Designning Studio</small></div></footer>';
const dialogs = '<dialog id="work-dialog"><button type="button" class="dialog-close" aria-label="Close">×</button><img id="dialog-image" alt=""><div class="dialog-body"><h2 id="dialog-title"></h2><p id="dialog-description"></p><a class="button" id="dialog-enquire" href="index.html#contact">Enquire about this design ↗</a></div></dialog>' +
  '<dialog id="review-dialog"><button type="button" class="dialog-close" aria-label="Close">×</button><form id="review-form"><h2>Write a review</h2><label for="review-name">Your name</label><input id="review-name" required maxlength="60"><label for="review-text">Your experience</label><textarea id="review-text" required maxlength="600" rows="4"></textarea><button class="button" type="submit">Save review</button><p class="note">Saved on this device only.</p></form></dialog>' +
  '<dialog id="draft-dialog"><button type="button" class="dialog-close" aria-label="Close">×</button><div class="dialog-body"><h2>Your enquiry</h2><textarea id="draft-text" rows="8" readonly></textarea><button id="copy-draft" class="button" type="button">Copy enquiry</button><p id="copy-status" role="status"></p><a id="send-draft" class="text-link" hidden>Send enquiry ↗</a></div></dialog>';
const bodies = [home, about, modelPage, designPage, servicePage];
pages.forEach(([file, title], i) => {
  const html = '<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">' +
    '<meta name="theme-color" content="#082c20"><meta name="description" content="Tamil Aari Designning Studio, an Aari crafting studio in Papanasam. Explore designs, blouse models and services.">' +
    '<title>' + title + ' | Tamil Aari Designning Studio</title><link rel="icon" type="image/png" href="assets/tamil-aari-emerald-logo.png"><link rel="stylesheet" href="styles.css"><link rel="stylesheet" href="theme.css"><script src="site-data.js" defer></script><script src="script.js" defer></script></head><body>' +
    header(file) + '<main id="main">' + bodies[i] + '</main>' + footer + dialogs + '</body></html>';
  fs.writeFileSync(file, html);
});
