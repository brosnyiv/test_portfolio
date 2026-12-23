# Brosny — Computer Scientist Portfolio

A modern, sleek, editorial-corporate portfolio website built with a **smoke white & warm beige** palette, smooth transitions, scroll choreography, and zero build dependencies.

## Opening the Site

Double-click `index.html` to open it directly in any modern browser. For local live-server testing:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Folder Structure

```text
portfolio/
├── index.html                  # Structure, copy, timeline, publications, contact
├── styles.css                  # Smoke white & beige palette, typography, motion
├── script.js                   # Filters, drawer modal, animations, form validation
├── README.md
└── assets/
    ├── hero-abstract.jpg       # Sculptural travertine & glass hero artwork
    ├── project-distributed.jpg # Distributed systems visual
    ├── project-ml.jpg          # Applied ML visual
    └── project-compiler.jpg    # Compiler architecture visual
```

## Personalizing Your Details

1. **Name, Bio & Links:** Edit the hero, email (`hello@brosny.dev`), social URLs, experience timeline, and publication abstracts inside `index.html`.
2. **Case Study Deep-Dives:** Edit the `CASE_STUDIES` object near the top of `script.js` to replace the sample projects, metrics, SVG diagrams, and engineering trade-offs with your own.
3. **Resume / CV PDF:** Replace the click handler on `#downloadCvBtn` in `script.js` with a direct `<a href="assets/your-cv.pdf" download>` link.
4. **Contact Form Delivery:** Connect `#inquiryForm` in `index.html` to a backend endpoint or a service like Formspree (`action="https://formspree.io/f/YOUR_ID" method="POST"`) and remove the preview submit handler in `script.js`.
