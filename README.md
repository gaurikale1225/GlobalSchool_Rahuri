# Global School Rahuri – Modern School Website

A modern, responsive, static multi-page educational website built for **Global School Rahuri, Maharashtra** using HTML5, CSS3, Vanilla JavaScript, Bootstrap 5, Bootstrap Icons, Google Fonts (`Outfit` & `Plus Jakarta Sans`), AOS (Animate On Scroll), and Swiper.js.

## Project Structure

```text
global-school-website/
├── index.html          # Home page (complete overview + admission enquiry)
├── about.html          # Story, Vision, Mission, Values, Why Choose Us & Stats
├── academics.html      # Editable academic divisions (Pre-Primary to Higher Secondary)
├── facilities.html     # Campus facilities (3-col desktop / 1-col mobile grid)
├── activities.html     # Co-curricular activities, events & school circulars
├── gallery.html        # Filterable Masonry photo gallery with interactive Lightbox
├── contact.html        # Contact info, Google Map, Contact & Admission Enquiry forms
├── css/
│   └── style.css       # Custom design system, palette, components & responsive rules
├── js/
│   └── script.js       # Preloader, scroll UI, AOS, Swiper, counters, gallery & form validation
├── images/             # School visual assets organized by section
└── README.md
```

## Pre-Publish Verification Checklist for School Administration

Before deploying to production, please verify and update the following editable placeholders:

1. **Academic Divisions (`academics.html`, `index.html`)**:
   - Confirm exact offered classes and academic wings (Pre-Primary, Primary, Secondary, Higher Secondary) and board affiliation details.
2. **Facilities (`facilities.html`, `index.html`)**:
   - Keep only facilities currently active and verified on campus.
3. **Statistics & Counters (`index.html`, `about.html`)**:
   - Update `data-counter-target="0"` and placeholder text (`[Verify]`) with verified school figures (e.g., `data-counter-target="15"`). Once a positive number is set, the animated counter automatically runs on scroll.
4. **Testimonials (`index.html`)**:
   - Replace the marked testimonial placeholders with genuine, approved quotes from parents, students, and alumni.
5. **News, Events & Circulars (`index.html`, `activities.html`)**:
   - Update admission dates, examination schedules, holiday notices, and circular details.
6. **Contact & Email (`contact.html`, `footer`, `js/script.js`)**:
   - Confirm phone (`+91 75880 94794`), address (`Kale Akhada Road, Rahuri, Maharashtra – 413705`), official school email address, office timings, and social media URLs.
7. **Form Backend Integration (`js/script.js`)**:
   - By default, `FORM_CONFIG.admissionEndpoint` and `FORM_CONFIG.contactEndpoint` in `js/script.js` are `null`. Validated forms show an informative notice instead of faking a submission. Set your backend/email API endpoint URLs in `js/script.js` to enable live submissions.
8. **Optional Floating WhatsApp Button**:
   - Confirm the school's official WhatsApp number before adding a floating WhatsApp widget (`https://wa.me/91XXXXXXXXXX`).

## Local Preview

Open `index.html` directly in any modern browser or serve the `global-school-website` directory via any static HTTP server (e.g. VS Code Live Server or `python -m http.server`).
