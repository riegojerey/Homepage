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
  description: 'Who the project was for, and its status. Status is only set when the owner gave one.',
  props: z.object({
    organisation: z.string(),
    status: z.enum(['Live', 'In development']).optional(),
  }),
  component: ({ props }) => (
    <div className="meta">
      <span>{props.organisation}</span>
      {props.status && (
        <Tag
          text={props.status}
          size="sm"
          variant={props.status === 'Live' ? 'success' : 'neutral'}
        />
      )}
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
  description: 'A screenshot with demo data. src is relative to public/ (no leading slash). width and height are the real pixel size.',
  props: z.object({
    src: z.string(),
    alt: z.string(),
    caption: z.string(),
    width: z.number(),
    height: z.number(),
  }),
  component: ({ props }) => (
    <figure className={props.width > props.height ? 'shot wide' : 'shot tall'} style={{ '--ar': (props.width / props.height).toFixed(3) } as React.CSSProperties}>
      <a href={`${BASE}/${props.src}`} target="_blank" rel="noopener noreferrer" title="Open full size">
        <img src={`${BASE}/${props.src}`} alt={props.alt} width={props.width} height={props.height} loading="lazy" decoding="async" />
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
    const shots = visuals.filter((v) => v.typeName !== 'Diagram')
    // Sum of the shots' aspect ratios: CSS caps the row at sum x 340px so the row height stays <= ~340px.
    const ratio = (v: { props?: unknown }) => {
      const p = v.props as { width?: number; height?: number } | undefined
      return (p?.width ?? 1) / (p?.height ?? 1)
    }
    const sum = shots.reduce((s, v) => s + ratio(v), 0)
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
            {shots.length > 0 && <div className="shots" style={{ '--sum': sum.toFixed(3) } as React.CSSProperties}>{renderNode(shots)}</div>}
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
