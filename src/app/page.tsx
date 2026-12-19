import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { Mail } from 'lucide-react'
import { Nav } from '../site/Nav'
import { ProjectView } from '../site/ProjectView'
import { Skills } from '../site/Skills'
import { FacebookIcon, GitHubIcon, LinkedInIcon, XIcon } from '../site/Icons'

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? ''
const EMAIL = 'mailto:riegojere@gmail.com'
const social = [
  { label: 'GitHub', href: 'https://github.com/riegojerey', Icon: GitHubIcon },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/riego-terte-210164173/', Icon: LinkedInIcon },
  { label: 'Facebook', href: 'https://www.facebook.com/RiegoJere', Icon: FacebookIcon },
  { label: 'X', href: 'https://twitter.com/RiegoJere', Icon: XIcon },
]

// Each project is a static OpenUI Lang program; the NN- filename prefix sets the order.
// Read at build time on the server; ProjectView (a client component) renders it with OpenUI's Renderer.
const dir = join(process.cwd(), 'src/content/projects')
const projects = readdirSync(dir)
  .filter((f) => f.endsWith('.oui'))
  .sort()
  .map((f) => ({ id: f, source: readFileSync(join(dir, f), 'utf8') }))

export default function Home() {
  return (
    <>
      <a className="skip" href="#content">Skip to content</a>
      <div className="wrap">
        <header className="side">
          <h1>Riego Jeremy Terte</h1>
          <p className="role">
            R&amp;D Director, Exoid Robotics
            <span>Founder, Digitap Systems</span>
          </p>
          <p className="one">Electronics engineer. I design circuits and write the firmware, apps and servers around them.</p>
          <Nav />
          <div className="foot">
            {/* TODO(resume): add a Resume button here once a clean resume PDF exists. */}
            <a className="btn" href={EMAIL}>
              <Mail size={18} strokeWidth={2} aria-hidden="true" />
              Email
            </a>
            {social.slice(0, 2).map(({ label, href, Icon }) => (
              <a className="ic" key={label} href={href} aria-label={label} target="_blank" rel="noopener noreferrer">
                <Icon />
              </a>
            ))}
          </div>
        </header>

        <main id="content">
          <p className="intro">
            BS Electronics and Communications Engineering, National University, Manila. Research presenter at ITC-CSCC 2019 in Jeju,
            Korea. Below is what I&apos;ve built, newest first.
          </p>

          <section id="work" aria-labelledby="work-h">
            <h2 id="work-h">Work</h2>
            {projects.map((p) => (
              <ProjectView key={p.id} source={p.source} />
            ))}
          </section>

          <section id="experience" aria-labelledby="experience-h">
            <h2 id="experience-h">Experience</h2>
            <ul className="exp">
              {/* TODO(dates): start year for the two roles below; no date is shown until the owner supplies it. */}
              <li>R&amp;D Director, Exoid Robotics</li>
              <li>Founder, Digitap Systems</li>
              <li>
                Research presenter, 34th ITC-CSCC, Jeju Shinhwa World, Korea, June 2019
                <div className="exp-shots">
                  <figure>
                    <img src={`${BASE}/experience/itc-cscc-presenting.webp`} alt="Three attendees wearing badges in front of the ITC-CSCC 2019 backdrop in Jeju" width={800} height={800} loading="lazy" decoding="async" />
                    <figcaption>Presenting at ITC-CSCC 2019</figcaption>
                  </figure>
                  <figure>
                    <img src={`${BASE}/experience/itc-cscc-materials.webp`} alt="The ITC-CSCC 2019 programme booklet and a name badge on a table" width={900} height={510} loading="lazy" decoding="async" />
                    <figcaption>Conference materials</figcaption>
                  </figure>
                </div>
              </li>
              <li>Project Engineer Trainee, Shuttle Marine Electro-Mechanical Training Center, February to April 2019</li>
              <li>BS Electronics and Communications Engineering, National University, Manila, 2020</li>
            </ul>
          </section>

          <section id="skills" aria-labelledby="skills-h">
            <h2 id="skills-h">Skills</h2>
            <Skills />
          </section>

          <section id="contact" aria-labelledby="contact-h">
            <h2 id="contact-h">Contact</h2>
            <p>The quickest way to reach me is email.</p>
            <ul className="contact">
              <li>
                <a href={EMAIL}>
                  <Mail size={18} strokeWidth={2} aria-hidden="true" />
                  riegojere@gmail.com
                </a>
              </li>
              {social.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer">
                    <Icon />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </main>
      </div>
    </>
  )
}
