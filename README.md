# Med Max Medicate

Premium multi-page website for **Med Max Medicate**, Lashtiyal Kalaroos (near Satabaran Caves).

## Pages
- `index.html` – Clean landing page
- `about.html` – About the store
- `doctors.html` – Doctor schedule + WhatsApp booking + Google Form update link
- `blog.html` – Health tips listing
- `blog/*.html` – Individual tip articles
- `contact.html` – Location, map (Satabaran Caves), phone, hours

## Design
Charcoal + Champagne Gold (ultra-premium boutique feel)

## Doctor Schedule Update (Google Form)
1. Create a Google Form with fields: Doctor Name, Specialty, Days, Time, Note, WhatsApp Number
2. Link responses to a Google Sheet
3. Replace the placeholder link in `doctors.html` (`YOUR_FORM_ID_HERE`)
4. (Optional advanced) Publish the Sheet as CSV and fetch it in `script.js` so the page updates automatically

## Placeholders to replace
- Phone / WhatsApp: `+91 98765 43210`
- Email: `info@medmaxmedicate.com`
- Google Form link in doctors.html

## Deploy
Upload the entire folder to a GitHub repository and enable GitHub Pages.
