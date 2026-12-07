# OCA Multi-Page Website

A responsive, military-inspired multi-page website for Officers Career Academy (OCA), Pune.

## Pages included

- `index.html` — Home: short introduction and links to all sections
- `about.html` — About OCA, introduction video, leadership, mission, aim and vision
- `courses.html` — Courses and programme information
- `results.html` — Published OCA results and cadet achievements
- `campus.html` — Campus and facilities
- `ssb-training.html` — SSB training information
- `success-stories.html` — Cadet achievements and stories
- `events-gallery.html` — OCA activities and photo gallery
- `admission.html` — Published admission stages and enquiry link
- `contact.html` — Phone, email, address, directions and WhatsApp enquiry form

## Run locally

1. Extract the ZIP.
2. Open the extracted `OCA-Multi-Page-Website` folder in Visual Studio Code.
3. Use the Live Server extension to open `index.html`.
4. You can also open `index.html` directly in a browser.

## Features

- Ten separate HTML pages with shared navigation and footer.
- Dark military-inspired navy, olive and gold visual theme.
- Responsive navigation and mobile menu.
- OCA introduction video stored locally at `assets/videos/oca-introduction.mp4`.
- OCA website photographs and logo used as remote image sources.
- Animated scroll reveals, hover effects and responsive layouts.
- English / Hindi / Marathi language selector using Google Translate's website widget. Translation requires an internet connection and is machine-generated.
- WhatsApp enquiry form that opens a pre-filled message to OCA.
- Fixed WhatsApp, Instagram and YouTube quick links on every page.

## Social links

- WhatsApp opens the OCA contact number published on the OCA website: +91 8446650474.
- Instagram and YouTube URLs were not supplied in the user's preferences. Their icons currently open platform search results for "Officers Career Academy" rather than claiming to be verified official profiles. Replace the URLs in the footer and floating buttons in each HTML file once OCA's official profile URLs are confirmed.

## Important publishing notes

- This is a static front-end website. The admission enquiry form opens WhatsApp; it does not store enquiries in a database.
- The logo and academy photographs are loaded from `ndacdscoachingpune.com`, so those images need an internet connection. The introduction video is included locally.
- The admission stages, courses, director biography, campus details and cadet achievements were organised from information published on OCA's website. Confirm current course dates, eligibility, fees, contact details and result totals with OCA before publishing.
- The results page intentionally does not invent annual written-qualified or final-selection totals.
- The Yashotej Academy reference was used for general layout inspiration only. Its branding, results, photographs and claims have not been presented as OCA's.
- Confirm that OCA has permission to use all academy photographs and video before publishing.
- Google Translate's widget is a third-party service and may change or become unavailable independently of this project.

## Main files

- `*.html` — individual website pages
- `css/style.css` — theme, layout, animations and responsive styles
- `js/main.js` — mobile menu, scroll reveal, year and WhatsApp form
- `js/language.js` — English / Hindi / Marathi language selector
- `assets/videos/oca-introduction.mp4` — supplied OCA introduction video
