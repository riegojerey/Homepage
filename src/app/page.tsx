import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { FileText, Mail } from 'lucide-react'
import { Nav } from '../site/Nav'
import { ProjectView } from '../site/ProjectView'
import { Skills } from '../site/Skills'
import { GitHubIcon, LinkedInIcon } from '../site/Icons'

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? ''
const ADDRESS = 'riegojere@gmail.com'
const EMAIL = `mailto:${ADDRESS}`
// TODO(cv): point this at a CV PDF once a clean one exists (no home address, birth date or phone number).
const CV_REQUEST = 'mailto:riegojere@gmail.com?subject=CV%20request'
const LINKEDIN = 'https://www.linkedin.com/in/riego-terte-210164173/'
const GITHUB = 'https://github.com/riegojerey'
const ext = { target: '_blank', rel: 'noopener noreferrer' } as const

// Each project is a static OpenUI Lang program; the NN- filename prefix sets the order.
// Read at build time on the server; ProjectView (a client component) renders it with OpenUI's Renderer.
const dir = join(process.cwd(), 'src/content/projects')
const projects = readdirSync(dir)
  .filter((f) => f.endsWith('.oui'))
  .sort()
  .map((f) => ({ id: f, source: readFileSync(join(dir, f), 'utf8') }))

const facts: [string, string, string][] = [
  ['Now', 'R&D Director', 'Exoid Robotics'],
  ['Also', 'Founder', 'Digitap Systems'],
  ['Studied', 'BS ECE', 'National University, 2020'],
  ['Presented', 'ITC-CSCC 2019', 'Research presenter, Jeju, Korea'],
]

export default function Home() {
  return (
    <>
      <a className="skip" href="#content">Skip to content</a>
      <div className="wrap">
        <header className="side">
          <div className="side-top">
            <h1>Riego Jeremy Terte</h1>
            <p className="title">Electronics engineer</p>
            <p className="headline">I design the circuit, write the firmware, and build the software around it.</p>
            {/* TODO(availability): wording not yet confirmed by the owner (see PRODUCT.md). */}
            <p className="avail">Open to conversations with engineering teams</p>
            <div className="cta">
              <a className="btn primary" href={EMAIL}>
                <Mail size={17} strokeWidth={2} aria-hidden="true" />
                Email me
              </a>
              <a className="btn icon" href={LINKEDIN} aria-label="LinkedIn" title="LinkedIn" {...ext}>
                <LinkedInIcon />
              </a>
              <a className="btn icon" href={GITHUB} aria-label="GitHub" title="GitHub" {...ext}>
                <GitHubIcon />
              </a>
            </div>
            {/* The address as text too: a mailto button does nothing on a machine with no mail app. */}
            <p className="addr">{ADDRESS}</p>
            <a className="cv" href={CV_REQUEST}>
              <FileText size={16} strokeWidth={2} aria-hidden="true" />
              Request my CV by email
            </a>
          </div>
          <Nav />
        </header>

        <main id="content">
          <dl className="facts">
            {facts.map(([k, a, b]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>
                  <strong>{a}</strong>
                  <span>{b}</span>
                </dd>
              </div>
            ))}
          </dl>

          <section id="work" aria-labelledby="work-h">
            <h2 id="work-h">Selected work</h2>
            {projects.map((p) => (
              <ProjectView key={p.id} source={p.source} />
            ))}
          </section>

          <section id="experience" aria-labelledby="experience-h">
            <h2 id="experience-h">Experience</h2>
            {/* TODO(dates): start years for Exoid Robotics and Digitap Systems; no date is shown until the owner gives them. */}
            <ol className="exp">
              <li>
                <div className="exp-head">
                  <h3>R&amp;D Director</h3>
                  <span className="org">Exoid Robotics</span>
                </div>
                <p>Quote Maker, ExoiDuino Blocks and ALPR Plate Manager above were built for Exoid Robotics.</p>
              </li>
              <li>
                <div className="exp-head">
                  <h3>Founder</h3>
                  <span className="org">Digitap Systems</span>
                </div>
                <p>A research and development company in the Philippines that builds hardware and software products.</p>
              </li>
              <li>
                <div className="exp-head">
                  <h3>Research presenter</h3>
                  <span className="org">34th ITC-CSCC, Jeju Shinhwa World, Korea</span>
                  <span className="when">June 2019</span>
                </div>
                <div className="exp-shots">
                  <figure>
                    <img src={`${BASE}/experience/itc-cscc-presenting.webp`} alt="Riego Jeremy Terte, on the left, with two other attendees wearing badges in front of the ITC-CSCC 2019 backdrop in Jeju" width={800} height={800} loading="lazy" decoding="async" />
                    <figcaption>Me on the left, at ITC-CSCC 2019</figcaption>
                  </figure>
                  <figure>
                    <img src={`${BASE}/experience/itc-cscc-materials.webp`} alt="The ITC-CSCC 2019 programme booklet and a name badge on a table" width={900} height={510} loading="lazy" decoding="async" />
                    <figcaption>Conference materials</figcaption>
                  </figure>
                </div>
              </li>
              <li>
                <div className="exp-head">
                  <h3>Project Engineer Trainee</h3>
                  <span className="org">Shuttle Marine Electro-Mechanical Training Center</span>
                  <span className="when">Feb to Apr 2019</span>
                </div>
              </li>
            </ol>
            <h3 className="sub-h">Education</h3>
            <div className="exp-head edu">
              <strong>BS Electronics and Communications Engineering</strong>
              <span className="org">National University, Manila</span>
              <span className="when">2020</span>
            </div>
          </section>

          <section id="skills" aria-labelledby="skills-h">
            <h2 id="skills-h">Skills</h2>
            <Skills />
          </section>

          <section id="contact" aria-labelledby="contact-h">
            <h2 id="contact-h">Contact</h2>
            <p className="contact-lede">Hiring for an engineering role, or want to talk about a project? Email is the quickest way to reach me.</p>
            {/* From 1024px the sticky sidebar already shows LinkedIn, GitHub and Request CV: CSS hides the repeats. */}
            <div className="cta contact-cta">
              <a className="btn primary" href={EMAIL}>
                <Mail size={17} strokeWidth={2} aria-hidden="true" />
                {ADDRESS}
              </a>
              <a className="btn" href={LINKEDIN} {...ext}>
                <LinkedInIcon />
                LinkedIn
              </a>
              <a className="btn" href={GITHUB} {...ext}>
                <GitHubIcon />
                GitHub
              </a>
              <a className="btn" href={CV_REQUEST}>
                <FileText size={16} strokeWidth={2} aria-hidden="true" />
                Request CV
              </a>
            </div>
          </section>
          <footer className="foot">
            <a href="https://github.com/riegojerey/Homepage" {...ext}>Source of this site</a>
          </footer>
        </main>
      </div>
    </>
  )
}
