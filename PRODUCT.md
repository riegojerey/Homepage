# PRODUCT.md: Riego Jeremy Terte, personal portfolio

The design brief for the portfolio at https://riegojerey.github.io/Homepage/. Read this before changing the page.

## Audience and job

- Primary reader: **employers and recruiters** (owner's decision, 2026-12-19). They scan for seconds.
- In the first screen they must learn: who this is, what they build, where they work now, one proof, and how to get
  in touch or get the resume.
- Projects come before "about". Every project says what it is, who it was for, the owner's role, the stack, its
  status, and a link (or why there is no link).

## Facts the page may state

| Fact | Source |
|---|---|
| Name: Riego Jeremy Terte | owner |
| Now: R&D Director at Exoid Robotics (listed first) | owner, 2026-12-19 |
| Also: Founder of Digitap Systems | owner, 2026-12-19 |
| Electronics engineer; BS Electronics and Communications Engineering, National University (NU), Manila, 2020 | resume.pdf |
| Research presenter, 34th ITC-CSCC, 23-26 June 2019, Jeju Shinhwa World, Korea | owner + conference listing |
| Based in the Philippines (country only, no city or address) | resume.pdf |
| Email riegojere@gmail.com; GitHub riegojerey; LinkedIn riego-terte-210164173; Facebook RiegoJere; X/Twitter RiegoJere | live page |

## Projects (owner: "all")

| Project | For | What it is | Link |
|---|---|---|---|
| tapin | Digitap Systems | NFC classroom attendance: teachers tap a phone on an NFC tag at the start of class and every 30 minutes. FastAPI + Postgres server, room-map admin console, Kotlin Android app, NTAG 424 DNA "Secure" mode, self-host package for schools. Status: working demo. | Private repo: no link. "Demo on request". |
| Quote Maker | Exoid Robotics (home automation) | Smart-home quotations: pick a tier or services, type device counts, download one signed PDF with Bill of Quantities, Proforma Invoice and DUPA pages. | https://riegojerey.github.io/quotemaker/ (live) and its repo |
| PlateQuote | Own product, in development | Quotations for 3D-print shops: import STL/3MF, price parts from printer/material presets, signed A4 PDF, share to Messenger; Android app via Capacitor. | Private: no link |
| ExoiDuino Blocks | Exoid Robotics | Block-based programming for Arduino (Uno, Nano, Mega): digital/analog I/O, serial, motors, sensors, PID blocks. | github.com/riegojerey/exoidduinoblocks |
| ALPR Plate Manager (repo ExoidPlateManager) | Exoid Robotics | Flask web app that manages licence plates for Home Assistant's plate recognition (ALPR). Python, Flask, Docker. | github.com/riegojerey/ExoidPlateManager |
| PID ball-and-beam | Personal / school | A ball balanced on a beam by a PID loop; Arduino C++, 3D-printed parts, tunable gains. | github.com/riegojerey/PID-Beam-Ball-balance |

Screenshots available (demo/sample data only): tapin console and phone, Quote Maker editor and PDF pages,
PlateQuote editor and PDF. **No hardware photos exist** (owner, 2026-12-19): hardware projects get a drawn diagram,
captioned as a diagram, never a fake photo.

## Design decisions (owner, 2026-12-19)

- Layout: recruiter-scan split (sticky left column with name, role, nav, contact; work scrolls on the right),
  with an end-to-end system diagram for tapin.
- Built on OpenUI (thesysdev/openui), static only: OpenUI React primitives and theme, project content written as
  OpenUI Lang and rendered by OpenUI's Renderer. No AI, no model calls, no API key; stays on GitHub Pages.
- PID ball-and-beam: course project for Feedback and Control Systems; the 3D-printed parts are adapted from an
  Electronoobs design, and the page says so.

## Must not

- No self-rated skill percentages, radar charts or star/fork counts.
- No invented facts: employment dates, team size, clients, results, paper title, city. Use a `TODO` comment and leave
  the line out until the owner supplies it.
- Do not link or publish the old `src/editable-stuff/resume.pdf`: it contains a home address, birth date, mobile
  number and referees' phone numbers.
- No falling petals, pulsing glows or motion without a `prefers-reduced-motion` gate.
- No eyebrow labels above headings, no section numbers, no emoji or unicode glyphs as icons.
- Section titles are plain: "Work", "Experience", "Skills", "Contact".

## Open questions for the owner

- Exoid Robotics: start year, what the R&D role covers (team? products?).
- Digitap Systems: founding year.
- ITC-CSCC 2019: paper title (not found in the published table of contents under this name).
- A current resume PDF without private details.
- Open to new roles? (Changes the contact line.)
