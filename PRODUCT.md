# PRODUCT.md: Riego Jeremy Terte, personal portfolio

The design brief for the portfolio at https://riegojerey.github.io/Homepage/. Read this before changing the page.

## Audience and job

- Primary reader: **companies looking to hire** (hiring managers, engineering leads, recruiters; owner's decision,
  2026-12-30, replacing "employers and recruiters" of 2026-12-19). They scan for seconds and must leave knowing
  whether to contact him.
- In the first screen they must learn: who this is, what he builds (named plainly), where he works now, that he is
  open to talking, one proof, and how to get in touch or ask for the CV.
- Projects come before "about". Every project says what it is, who it was for, the stack, its status, and a link (or
  why there is no link).
- Tone: professional and plain. First person, no jokes, no metaphors.

## Facts the page may state

| Fact | Source |
|---|---|
| Name: Riego Jeremy Terte | owner |
| Now: R&D Director at Exoid Robotics (listed first) | owner, 2026-12-19 |
| Also: Founder of Digitap Systems | owner, 2026-12-19 |
| Electronics engineer; BS Electronics and Communications Engineering, National University (NU), Manila, 2020 | resume.pdf |
| Research presenter, 34th ITC-CSCC, 23-26 June 2019, Jeju Shinhwa World, Korea | owner + conference listing |
| Project Engineer Trainee, Shuttle Marine Electro-Mechanical Training Center, February to April 2019 | resume.pdf |
| Based in the Philippines (country only, no city or address) | resume.pdf |
| Email riegojere@gmail.com; GitHub riegojerey; LinkedIn riego-terte-210164173 | live page |
| In the ITC-CSCC 2019 group photo, the owner is the person on the left | owner, 2027-01-01 |

Facebook (RiegoJere) and X (RiegoJere) exist but are left off the page for the hiring audience (2026-12-30).

## Projects (page order, 2026-12-30)

| Project | For | What it is | Link |
|---|---|---|---|
| Quote Maker | Exoid Robotics (home automation) | Smart-home quotations: pick a tier or services, type device counts, download one signed PDF with Bill of Quantities, Proforma Invoice and DUPA pages. | https://riegojerey.github.io/quotemaker/ (live) and its repo |
| ExoiDuino Blocks | Exoid Robotics | Block-based programming for Arduino (Uno, Nano, Mega): digital/analog I/O, serial, motors, sensors, PID blocks. | github.com/riegojerey/exoidduinoblocks |
| ALPR Plate Manager (repo ExoidPlateManager) | Exoid Robotics | Flask web app that manages licence plates for Home Assistant's plate recognition (ALPR). Python, Flask, Docker. | github.com/riegojerey/ExoidPlateManager |
| PID ball-and-beam | Course project | A ball balanced on a beam by a PID loop; Arduino C++, 3D-printed parts, tunable gains. | github.com/riegojerey/PID-Beam-Ball-balance |
| PlateQuote | Own product, in development | Quotations for 3D-print shops: import STL/3MF, price parts from printer/material presets, signed A4 PDF, share to Messenger; Android app via Capacitor. | Private: no link |

Hardware-related proof comes before the in-development private app. Screenshots available (demo/sample data only):
Quote Maker editor and PDF pages, ExoiDuino editor, PlateQuote editor and PDF. **No hardware photos exist** (owner,
2026-12-19): hardware projects get a drawn diagram, captioned as a diagram, never a fake photo.

## Design decisions

- 2027-01-01 (owner approved the review fixes):
  - Each project with screenshots leads with one readable crop at full card width, never shown above its real pixel
    width; its link opens the uncropped image (`Shot`'s optional `full`). Other screenshots are 200px-tall
    thumbnails. Crops are cut from the existing sample-data screenshots and their captions say what the link opens.
  - The email address is shown as text under the sidebar buttons, because a mailto button does nothing on a machine
    with no mail app. From 1024px the Contact section keeps only the email button (the sidebar shows the rest).
  - Small labels (fact row, Education, skill groups) are sentence case, no letter-spacing. Each section after
    Selected work opens with a rule that starts as a 32x2 accent trace, the same mark as the current nav link.
  - Link previews: Open Graph and Twitter tags, image `public/og.png` (1200x630), made by `scripts/make-og.mjs`.
  - Hardware card: left out until the owner supplies a board of their own. The boards in the public
    `riegojerey/engineering` repo (pc-volume-controller, LED) were built by the coding agent and must not be shown as
    the owner's circuit work.
- 2026-12-30 (owner picked "sketch A with B's headline and fact row"):
  - Sticky left column on desktop: name, "Electronics engineer", the headline "I design the circuit, write the
    firmware, and build the software around it.", the availability line, buttons (Email me, LinkedIn, GitHub,
    Request CV), section nav.
  - Right column: a fact row (Now / Also / Studied / Presented), then the project cards, Experience, Skills, Contact.
  - Corporate look: white and navy, one blue accent, Inter. Dark mode follows the OS. The Kanagawa palette and the
    Instrument Serif headings are retired.
  - Availability line: "Open to conversations with engineering teams" (default chosen by Hermes; owner has not
    confirmed the wording. Alternatives: "Open to full-time roles", contract work).
  - "Request CV" is a mailto link with the subject "CV request" until a clean CV PDF exists.
- 2026-12-19, still binding: built on OpenUI (thesysdev/openui), static only: OpenUI React primitives and theme,
  project content written as OpenUI Lang and rendered by OpenUI's Renderer. No AI, no model calls, no API key; stays
  on GitHub Pages. PID ball-and-beam's 3D-printed parts are adapted from an Electronoobs design, and the page says so.

## Owner removals (do not add back)

- 2026-12-30: the green availability dot, and the green "Live" status tag on Quote Maker. Standing rule: no status
  dots, no "live" pills, no green indicator colours anywhere on the page.
- 2026-12-30: repeated lines: "Based in the Philippines" in the sidebar, and "Riego Jeremy Terte, electronics
  engineer" in the footer. Standing rule: say each fact once.

## Must not

- No self-rated skill percentages, radar charts or star/fork counts.
- No invented facts: employment dates, team size, clients, results, paper title, city. Use a `TODO` comment and leave
  the line out until the owner supplies it.
- Do not link or publish the old `src/editable-stuff/resume.pdf`: it contains a home address, birth date, mobile
  number and referees' phone numbers.
- No motion without a `prefers-reduced-motion` gate; at most the one diagram draw-in.
- No section numbers, no emoji or unicode glyphs as icons.
- Section titles are plain: "Selected work", "Experience", "Skills", "Contact".
- A button must do something: no dead "coming soon" buttons.

## Open questions for the owner

- Availability wording (see above).
- Exoid Robotics: start year, what the R&D role covers (team? products?).
- Digitap Systems: founding year.
- City, or "remote OK".
- ITC-CSCC 2019: paper title (not found in the published table of contents under this name).
- A current CV PDF without private details (replaces the "Request CV" mailto).
- A board of the owner's own for a hardware card (KiCad files, renders or photos), so "I design the circuit" has
  proof on the page.
