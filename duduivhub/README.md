# DUDU IV HUB Website

Modern, responsive website inspired by **GT Holidays** design with yellow/orange theme and full-width hero carousel. Includes Home, IV Packages, and Contact pages.

## Design Features
- **Yellow brand logo box** with black text (GT Holidays style)
- **Full-width hero carousel** with overlay text and navigation arrows
- **Sticky header** with horizontal navigation
- **Phone button** in header for direct calls
- **WhatsApp floating button** (bottom-left)
- **Script font accent** (Dancing Script) for hero tagline
- **Responsive mobile menu**

## Structure
- `index.html` – Home page with hero carousel, features, services preview
- `iv.html` – IV packages with pricing cards
- `about.html` – Company information and contact details
- `assets/css/style.css` – Complete GT Holidays-inspired styling
- `assets/js/main.js` – Mobile menu, carousel controls, smooth scroll
- `assets/img/` – Images folder (placeholder favicon)

## Preview Locally

### Option 1: Direct open
Double-click `index.html` to open in your browser.

### Option 2: Local server (recommended)
**Windows PowerShell:**
```powershell
cd "C:\Users\Gokul Kumar\CascadeProjects\duduivhub"
python -m http.server 8080
```
Then open: http://localhost:8080/index.html

## Customization

### Update Contact Info
- Phone: Search for `+919940882200` and replace
- Email: Search for `hello@duduivhub.com` and replace
- WhatsApp: Update `wa.me/919940882200` in all HTML files

### Change Colors
Edit `assets/css/style.css` `:root` section:
```css
--yellow:#ffc107;    /* Brand yellow */
--orange:#ff9800;    /* Accent orange */
--black:#000;        /* Text/header bg */
```

### Add Hero Images
Replace the Unsplash URL in CSS line 47:
```css
background:url('assets/img/hero.jpg') center/cover;
```

### Logo Text
Search for `dudu iv hub` in HTML files and update.

## Next Steps
- Add real hero images to `assets/img/`
- Implement multi-slide carousel logic in `main.js`
- Add more content sections (testimonials, gallery, FAQ)
- Replace placeholder favicon with actual logo
- Add social media icons to footer
