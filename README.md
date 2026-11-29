# Global Haulway - Milestone 2

## 1. Accessibility Fixes (WAVE Error Prevention)
* I added an `alt` attribute to the image on the Projects page to ensure screen readers can describe the visual content to visually impaired users.
* I selected a high-contrast color palette (neon green `#D6FA6B` against dark backgrounds `#141414`) to prevent low-contrast errors and meet WCAG AA visual standards.
* I included the `lang="en"` attribute in the root `<html>` tag on every page to ensure assistive technologies apply the correct English pronunciation rules.

## 2. Visual Design (Gestalt Principles)
* **Proximity:** I used the principle of proximity by applying a strict 8px spacing system, intentionally grouping related form elements (like a label and its respective input box) close together so users instantly perceive them as a single connected unit.
* **Similarity:** I used the principle of similarity by styling all of the service cards on the Projects page with identical borders, background colors, padding, and typography, which visually signals to the user that these items share the same level of hierarchy and function.

# Global Haulway - Milestone 4: JavaScript Added

Live site: https://dmadison-dot.github.io/Global-Haulway-test/

## 1. DOM Interaction
* I added a mobile nav toggle using `querySelector` + `addEventListener` in `script.js`. The Menu button toggles the navigation and updates `aria-expanded`, so it works with a mouse, touch, Tab, Enter, and Space.
* I added a service filter on the Our Services page. Filter buttons (All Services, Junk & Cleanouts, Moving & Delivery, Specialty Services) show or hide the matching service items and update `aria-pressed`.

## 2. Form Validation
* I expanded the contact form on the About page to five required fields: Full Name, Email Address, Phone Number, Service Needed, and Message.
* JavaScript validation in `script.js` prevents submission when a required field is empty or the email address is invalid. Error messages appear in the DOM next to each field (never with `alert()`), with `aria-invalid` and `aria-describedby` for screen readers.
* Each error clears as soon as the user corrects that field, and a success message appears in the DOM when the form is valid.

## 3. API Fetch (bonus)
* I used `fetch()` to call the free Open-Meteo API (no key needed) and display the live Atlanta temperature on the home page, with a fallback message if the request fails.

## 4. Milestone 3 feedback fix
* I changed the nav link color from `#D6FA6B` to `#1F4D00` on the white page background, so the nav links now pass WCAG AA contrast (the Milestone 3 feedback noted about 1.2 to 1 contrast).
