'use client'
import { createLibrary, defineComponent } from '@openuidev/react-lang'
import { Tag, TagBlock } from '@openuidev/react-components'
import { z } from 'zod'
import { DiagramFigure, diagramIds } from './diagrams'
import { ExternalLink } from 'lucide-react'

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? ''

// Leaf components first: a parent's schema refers to them with `.ref`.
export const Meta = defineComponent({
  name: 'Meta',
  description: 'Who the project was for, and its status. Status is only set when the owner gave one. No "Live" status: the owner removed it (2026-12-30); an "Open the app" link says it instead.',
  props: z.object({
    organisation: z.string(),
    status: z.enum(['In development']).optional(),
  }),
  component: ({ props }) => (
    <div className="meta">
      <span>{props.organisation}</span>
      {props.status && <Tag text={props.status} size="sm" variant="neutral" />}
    </div>
  ),
})

export const Summary = defineComponent({
  name: 'Summary',
  description: 'One short paragraph: what the project is.',
  props: z.object({ text: z.string() }),
  component: ({ props }) => <p className="summary">{props.text}</p>,
})

export const Role = defineComponent({
  name: 'Role',
  description: 'What the site owner did on the project, first person. Leave out when not known.',
  props: z.object({ text: z.string() }),
  component: ({ props }) => <p className="role-line">{props.text}</p>,
})

export const Stack = defineComponent({
  name: 'Stack',
  description: 'Technology tags, plain names only.',
  props: z.object({ items: z.array(z.string()) }),
  component: ({ props }) => (
    <TagBlock>
      {props.items.map((t) => (
        <Tag key={t} text={t} size="md" variant="neutral" />
      ))}
    </TagBlock>
  ),
})

export const Shot = defineComponent({
  name: 'Shot',
  description:
    'A screenshot with demo data. src is relative to public/ (no leading slash). width and height are the real pixel size. The first Shot of a project is its lead: shown at full card width (never above its real size), so make it a crop that is readable at that size. full, when set, is the uncropped image the lead was cut from; the link opens it.',
  props: z.object({
    src: z.string(),
    alt: z.string(),
    caption: z.string(),
    width: z.number(),
    height: z.number(),
    full: z.string().optional(),
  }),
  component: ({ props }) => (
    <figure
      className={props.width > props.height ? 'shot wide' : 'shot tall'}
      style={{ '--ar': (props.width / props.height).toFixed(3), '--w': `${props.width}px` } as React.CSSProperties}
    >
      <a href={`${BASE}/${props.full ?? props.src}`} target="_blank" rel="noopener noreferrer">
        <img src={`${BASE}/${props.src}`} alt={props.alt} width={props.width} height={props.height} loading="lazy" decoding="async" />
        <span className="vh"> (opens the full-size image in a new tab)</span>
      </a>
      <figcaption>{props.caption}</figcaption>
    </figure>
  ),
})

export const Diagram = defineComponent({
  name: 'Diagram',
  description: 'An authored system diagram, picked by id. Use for hardware projects that have no photo.',
  props: z.object({ id: z.enum(diagramIds) }),
  component: ({ props }) => <DiagramFigure id={props.id} />,
})

export const Link = defineComponent({
  name: 'Link',
  description: 'One outbound link with a short label.',
  props: z.object({ label: z.string(), href: z.string() }),
  component: ({ props }) => (
    <a className="out" href={props.href} target="_blank" rel="noopener noreferrer">
      {props.label}
      <ExternalLink size={14} strokeWidth={2} aria-hidden="true" />
    </a>
  ),
})

export const Links = defineComponent({
  name: 'Links',
  description: 'Outbound links, plus an optional plain-text note such as why there is no link.',
  props: z.object({ items: z.array(Link.ref), note: z.string().optional() }),
  component: ({ props, renderNode }) => (
    <div className="links">
      {renderNode(props.items)}
      {props.note && <span className="note">{props.note}</span>}
    </div>
  ),
})

export const Project = defineComponent({
  name: 'Project',
  description: 'Root: one portfolio project. Title, who it was for, summary, stack; then optional role, visuals and links.',
  props: z.object({
    title: z.string(),
    meta: Meta.ref,
    summary: Summary.ref,
    stack: Stack.ref,
    role: z.optional(Role.ref),
    visuals: z.array(z.union([Shot.ref, Diagram.ref])).optional(),
    links: z.optional(Links.ref),
  }),
  component: ({ props, renderNode }) => {
    const visuals: { typeName?: string; props?: unknown }[] = props.visuals ?? []
    const diagrams = visuals.filter((v) => v.typeName === 'Diagram')
    // The first shot is the lead (full card width, readable); the rest sit below it as 200px-tall thumbnails.
    const [lead, ...shots] = visuals.filter((v) => v.typeName !== 'Diagram')
    return (
      <article className="project">
        <h3>{props.title}</h3>
        {renderNode(props.meta)}
        {renderNode(props.summary)}
        {renderNode(props.role)}
        {renderNode(props.stack)}
        {visuals.length > 0 && (
          <div className="visuals">
            {diagrams.length > 0 && <div className="diagrams">{renderNode(diagrams)}</div>}
            {lead && <div className="lead">{renderNode(lead)}</div>}
            {shots.length > 0 && <div className="shots">{renderNode(shots)}</div>}
          </div>
        )}
        {renderNode(props.links)}
      </article>
    )
  },
})

export const portfolioLibrary = createLibrary({
  id: 'portfolio',
  root: 'Project',
  components: [Project, Meta, Summary, Role, Stack, Shot, Diagram, Link, Links],
})
