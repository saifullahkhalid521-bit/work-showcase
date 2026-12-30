# Aurelia Estates

A premium, responsive real-estate agency website built with HTML, CSS and Vanilla JavaScript. This is a frontend portfolio project with sample property and editorial content.

## Run locally
1. Extract the project and open the `aurelia-estates` folder in VS Code.
2. Install the Live Server extension.
3. Right-click `index.html` and choose **Open with Live Server**.
4. Internet access is needed for external fonts, images and GSAP CDN resources.

## Pages
- `index.html` — homepage, featured properties, testimonials slider and journal highlights.
- `properties.html` — property listing, search, filters and sorting.
- `property-details.html?id=1` — dynamic property detail page, gallery and enquiry form.
- `about.html` — agency story, values, team and illustrative statistics.
- `contact.html` — contact information and frontend enquiry form.
- `journal.html` — editorial listing with category filters and search.
- `article.html?slug=...` — dynamic individual journal article with related stories.

## Main features
### Properties
- Eight sample properties stored in `js/data.js`.
- Search by property name/location; filter by city, type and maximum price.
- Sort by featured status, price or name. Featured properties are prioritized by their `FEATURED` status.
- Dynamic detail pages with gallery/lightbox, amenities, facts and related properties.

### Testimonials
- Homepage testimonial slider with previous/next controls.
- Current testimonials are illustrative demo content, not verified endorsements.

### Journal
- Six sample editorial articles in `js/journal-data.js`.
- Category filters and live search.
- Dynamic article detail pages selected by URL slug.
- Related articles on each story page.

## Project structure
```text
aurelia-estates/
├── index.html
├── properties.html
├── property-details.html
├── about.html
├── contact.html
├── journal.html
├── article.html
├── README.md
├── css/
│   ├── site-enhancements.css
│   ├── style.css
│   ├── responsive.css
│   ├── properties.css
│   ├── property-details.css
│   ├── about-contact.css
│   └── journal.css
└── js/
    ├── site-enhancements.js
    ├── data.js
    ├── main.js
    ├── properties.js
    ├── property-details.js
    ├── about-contact.js
    ├── journal-data.js
    ├── testimonials.js
    ├── journal.js
    └── article.js
```

## Important notes
- This project is frontend-only. Enquiry forms display client-side confirmation; they do not send emails or store submissions.
- Property details, testimonials, journal articles, team profiles and agency statistics are sample content. Replace them with approved, accurate business content before commercial use.
- Images and fonts currently load from external URLs. The `assets/` folder is reserved for local assets; image sourcing/localization is intentionally deferred.
- GSAP and ScrollTrigger provide optional animation. Core interactions have vanilla JavaScript implementations.

## Future improvements
- Connect a backend and database for properties and enquiries.
- Add an admin dashboard and content management.
- Replace remote image URLs with optimized local assets.
- Add SEO metadata, sitemap and richer accessibility testing.


## Site-wide polish and motion

- The shared glass-effect navigation is styled in `css/site-enhancements.css`.
- Native select controls use a consistent visual treatment; the opened option popup may still use the browser/operating-system appearance.
- `js/site-enhancements.js` initializes Lenis smooth scrolling across all pages and handles smooth Back to Top links.
- Property and journal search/filter results fade out and return with a subtle staggered entrance.
- Reduced-motion preferences are respected.
- GSAP, ScrollTrigger, Lenis and Google Fonts are loaded from CDNs, so these enhancements require an internet connection.


## Portfolio handoff notes

This project is a **frontend demonstration**, not a live estate agency website.

### Before presenting or using it for a real business
- Replace all sample property listings, team profiles, testimonials, journal content and business statistics with approved information.
- Add the agency's verified email address, phone number and office details.
- Connect the homepage, property enquiry and contact forms to a form service or backend. At present, they validate in the browser only; no enquiry is transmitted or stored.
- Review image usage and licensing, then consider hosting optimized image files locally.
- Add the final deployed URL as the canonical URL and set a real social preview image when a domain is available.

### Manual responsive and interaction QA
Test each page at approximately 360px, 390px, 768px, 1024px and 1440px widths:
- Navigation opens, closes and remains keyboard accessible.
- No horizontal overflow or clipped headings/cards.
- Property search, filters, sorting and reset work together.
- Property detail links work with valid and invalid IDs.
- Gallery thumbnails, previous/next controls, Escape key and lightbox close work.
- Journal category filters, search and article links work.
- Forms show browser validation and clearly state that demo submissions are not sent.
- Keyboard focus is visible and reduced-motion preferences are respected.

### SEO and sharing metadata
Each static page includes a page-specific description and Open Graph/Twitter title and description defaults. Dynamic property and article pages update their document title and description at runtime. Add canonical URLs and a real preview image after deployment to a permanent domain.
