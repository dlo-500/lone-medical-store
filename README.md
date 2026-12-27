# Lone Medical Store

Premium website for **Lone Medical Store**, Lashtiyal Kalaroos.

## Live Demo
After pushing to GitHub, enable **GitHub Pages** (Settings → Pages → Deploy from main branch).

## How to Update Doctor Schedule

1. Open `script.js`
2. Edit the `doctorSchedule` array at the top
3. Change name, specialty, days, time, or note
4. Commit & push — the site updates automatically

```js
const doctorSchedule = [
  {
    name: "Dr. Your Name",
    specialty: "General Physician",
    days: "Monday & Thursday",
    time: "10:00 AM – 1:00 PM",
    note: "Walk-ins welcome"
  }
];
```

## How to Replace Placeholders

| Item              | Where to change                          |
|-------------------|------------------------------------------|
| Phone / WhatsApp  | Search `+91 98765 43210` in all files    |
| Email             | Search `info@lonemedicalstore.com`       |
| Address           | Search `Near Main Market`                |
| Doctor names      | `script.js` → `doctorSchedule`           |
| Images            | Replace Unsplash URLs in `index.html`    |
| Offers            | Edit the Offers section in `index.html`  |

## Structure

```
lone-medical-store/
├── index.html      # Main page
├── styles.css      # Premium luxury styles
├── script.js       # Interactivity + editable schedule
└── README.md
```

## Design

- Deep navy + soft gold luxury medical theme
- Smooth scroll & reveal animations
- Fully responsive
- Sticky navbar + floating WhatsApp button
- Google Maps embed
- Easy static maintenance (no backend required)
