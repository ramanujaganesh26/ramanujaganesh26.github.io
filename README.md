# Ramanuja Ganesh K — Design-to-Code Portfolio

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS5](https://img.shields.io/badge/CSS5-663399?style=for-the-badge&logo=css&logoColor=white)
![Figma](https://img.shields.io/badge/Figma-F24E1E?style=for-the-badge&logo=figma&logoColor=white)
![Kotlin](https://img.shields.io/badge/Kotlin_2.2-7F52FF?style=for-the-badge&logo=kotlin&logoColor=white)
![Jetpack Compose](https://img.shields.io/badge/Jetpack_Compose_M3-4285F4?style=for-the-badge&logo=jetpackcompose&logoColor=white)
![Android Studio](https://img.shields.io/badge/Android_Studio-3DDC84?style=for-the-badge&logo=androidstudio&logoColor=black)

End-to-end **Figma → Production Code** portfolio showcasing projects designed and prototyped in **Figma** and converted directly into **HTML5 & modern CSS5** web applications and **Android Studio (Kotlin + Jetpack Compose)** builds.

---

## Live Portfolio & Project Previews

- **Live Portfolio Website**: [https://ramanujaganesh26.github.io/](https://ramanujaganesh26.github.io/)

| # | Project | Workflow | Figma Design | Live Website Preview |
|---|---|---|---|---|
| **01** | **Kestrel Digital** | Figma Brand Rebrand → HTML5 & CSS5 | [View Figma Design](https://www.figma.com/design/A1Pbo3o4XzeTB99l5LuLNb/Positivus-Landing-Page-Design--Community---Copy-?node-id=330-762) | [Live Website](https://ramanujaganesh26.github.io/kestrel/) |
| **02** | **Stratos Weather** | Figma 12-Slide M3 Prototype → Android Studio APK | [Play 12-Slide Prototype](https://www.figma.com/design/CVHhy2HdqgMJhyOWMvegJA/Live-Weather--Community---Copy---Copy-?node-id=5011-2) · [5-Screen Wireframes](https://www.figma.com/design/CVHhy2HdqgMJhyOWMvegJA/Live-Weather--Community---Copy---Copy-?node-id=5006-3) | [Case Study & Kotlin Map](https://ramanujaganesh26.github.io/#stratos) |
| **03** | **DermaPulse India** | Figma 37-Screen Clinical System → Android APK & Web Studio | [Open Figma Wirepipelines](https://www.figma.com/design/QLi8T9TlL8XugwP5VEo9vI/Medical-Health-Mobile-App-Dermatology-App-Ui-Kit-Doctor-Mobile-App--Community---Copy-?node-id=3003-2) | [Live 360×800 Web Studio](https://ramanujaganesh26.github.io/DermaPulse/) |
| **04** | **Tega Sips** | Mobile-First Storefront → Dynamic-Theme HTML5 / CSS | [Case Study Overview](https://ramanujaganesh26.github.io/#tegasips) | [Live Storefront](https://ramanujaganesh26.github.io/TegaSips/) |

---

## Tech Stack (HTML5 & CSS5 Architecture)

- **HTML5**: Semantic landmarks (`<header>`, `<nav>`, `<main>`, `<article>`, `<figure>`), native `<dialog>` full-resolution lightbox modal, exclusive `<details name="...">` Figma-to-Code file traceability drawers, and accessible `<fieldset>` filters.
- **CSS5**: Deterministic `@layer` cascade (`reset, tokens, base, components, sections`), native **CSS Nesting**, **`@container`** container queries, **zero-JS `:has()`** track filtering, perceptual **`oklch()` & `color-mix(in oklch, ...)`** color scales, `@property` typed custom properties, and scroll-driven progress (`animation-timeline: scroll()`).
- **Android Studio**: Kotlin 2.2, Jetpack Compose Material 3, custom Compose `Canvas` telemetry charts, live Open-Meteo APIs, localized `₹ INR` / UPI flows, and verified debug APKs.

---

## Repository Layout

```text
.
├── index.html          # Main HTML5 & CSS5 Portfolio (ramanujaganesh26.github.io)
├── css/                # Modular CSS5 stylesheets (@layer, @container, :has(), oklch)
├── js/main.js          # Progressive <dialog> lightbox & active navigation highlight
├── assets/             # Showcase renders & Figma comparison visuals
├── kestrel/            # Live Kestrel Digital HTML5 & CSS5 website (/kestrel/)
├── DermaPulse/         # Live DermaPulse 360×800 clinical prototype studio (/DermaPulse/)
└── TegaSips/           # Live Tega Sips dynamic-flavour storefront (/TegaSips/)
```
