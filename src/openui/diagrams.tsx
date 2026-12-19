'use client'
import { useEffect, useRef } from 'react'

type Node = { x: number; y: number; w: number; h: number; title: string; lines?: string[] }
type Trace = { d: string; from: [number, number]; to: [number, number]; cap: string; capAt: [number, number]; anchor?: 'end' | 'middle'; rotate?: boolean }
type Layout = { w: number; h: number; nodes: Node[]; traces: Trace[] }
type Spec = { label: string; nodes: { title: string; lines?: string[] }[]; caps: [string, string, string]; feedback?: string }

// One set of nodes and captions, two authored layouts: a vertical zigzag for narrow containers and a
// two-row snake (left to right, then right to left) for wide ones. A container query picks one.
const node = (n: Spec['nodes'][number], x: number, y: number): Node => ({ ...n, x, y, w: 200, h: 84 })

function vertical(s: Spec): Layout {
  const nodes = s.nodes.map((n, i) => node(n, i % 2 ? 170 : 10, 10 + i * 130))
  const traces: Trace[] = [
    { d: 'M110 94 V182 H170', from: [110, 94], to: [170, 182], cap: s.caps[0], capAt: [120, 134] },
    { d: 'M270 224 V312 H210', from: [270, 224], to: [210, 312], cap: s.caps[1], capAt: [280, 270] },
    { d: 'M110 354 V442 H170', from: [110, 354], to: [170, 442], cap: s.caps[2], capAt: [120, 392] },
  ]
  if (s.feedback)
    // the label runs along the feedback trace's own vertical segment
    traces.push({ d: 'M370 442 H405 V52 H210', from: [370, 442], to: [210, 52], cap: s.feedback, capAt: [420, 250], anchor: 'middle', rotate: true })
  return { w: s.feedback ? 440 : 380, h: 500, nodes, traces }
}

function horizontal(s: Spec): Layout {
  const nodes = [node(s.nodes[0], 10, 10), node(s.nodes[1], 370, 10), node(s.nodes[2], 370, 190), node(s.nodes[3], 10, 190)].map((n) => ({ ...n, w: 220 }))
  const traces: Trace[] = [
    { d: 'M230 52 H370', from: [230, 52], to: [370, 52], cap: s.caps[0], capAt: [240, 42] },
    { d: 'M480 94 V190', from: [480, 94], to: [480, 190], cap: s.caps[1], capAt: [494, 148] },
    { d: 'M370 232 H230', from: [370, 232], to: [230, 232], cap: s.caps[2], capAt: [240, 222] },
  ]
  if (s.feedback) traces.push({ d: 'M120 190 V94', from: [120, 190], to: [120, 94], cap: s.feedback, capAt: [134, 148] })
  return { w: 600, h: 284, nodes, traces }
}

const specs: Record<string, Spec> = {
  tapin: {
    label:
      'Diagram of how tapin works. An NTAG 424 DNA tag, one per room, is tapped by the Kotlin Android app (NFC tap). The app sends the tap to the server, FastAPI with Postgres in Docker, over HTTPS. The server feeds the admin console (room map, alerts, reports) live.',
    nodes: [{ title: 'Tag', lines: ['NTAG 424 DNA', 'one per room'] }, { title: 'Android app', lines: ['Kotlin, reads the tag'] }, { title: 'Server', lines: ['FastAPI + Postgres', 'Docker'] }, { title: 'Admin console', lines: ['room map, alerts,', 'reports'] }],
    caps: ['NFC tap', 'HTTPS', 'live'],
  },
  alpr: {
    label:
      'Diagram of the ALPR setup. A camera sends images to ALPR running on CodeProject.AI. It passes plate text to Home Assistant, which checks the watched plates kept in the Flask Plate Manager.',
    nodes: [{ title: 'Camera' }, { title: 'ALPR', lines: ['CodeProject.AI'] }, { title: 'Home Assistant' }, { title: 'Plate Manager', lines: ['Flask, watched plates'] }],
    caps: ['image', 'plate text', 'watched plates'],
  },
  pid: {
    label:
      'Diagram of the ball-and-beam control loop. An ultrasonic sensor reads the ball distance and sends it to an Arduino running the PID loop. The Arduino sets the servo angle, the servo tilts the beam, and the ball position on the beam is fed back to the sensor.',
    nodes: [{ title: 'Ultrasonic sensor', lines: ['reads ball distance'] }, { title: 'Arduino', lines: ['PID loop'] }, { title: 'Servo', lines: ['tilts the beam'] }, { title: 'Beam', lines: ['ping-pong ball'] }],
    caps: ['distance', 'angle', 'tilt'],
    feedback: 'ball position',
  },
}

export const diagramIds = Object.keys(specs) as ['tapin', 'alpr', 'pid']

function Svg({ l, label, cls }: { l: Layout; label: string; cls: string }) {
  return (
    <svg className={cls} viewBox={`0 0 ${l.w} ${l.h}`} role="img" aria-label={label}>
      {l.traces.map((t) => (
        <g key={t.cap}>
          <path className="trace" d={t.d} pathLength={1} />
          <circle className="pad" cx={t.from[0]} cy={t.from[1]} r={4} />
          <circle className="pad" cx={t.to[0]} cy={t.to[1]} r={4} />
          <text className="cap" x={t.capAt[0]} y={t.capAt[1]} textAnchor={t.anchor ?? 'start'} transform={t.rotate ? `rotate(-90 ${t.capAt[0]} ${t.capAt[1]})` : undefined}>
            {t.cap}
          </text>
        </g>
      ))}
      {l.nodes.map((n) => {
        const lines = n.lines ?? []
        return (
          <g className="node" key={n.title}>
            <rect x={n.x} y={n.y} width={n.w} height={n.h} rx={8} />
            <text className="t" x={n.x + 12} y={lines.length ? n.y + 30 : n.y + n.h / 2 + 5}>{n.title}</text>
            {lines.map((s, i) => (
              <text className="s" key={s} x={n.x + 12} y={n.y + 52 + i * 18}>{s}</text>
            ))}
          </g>
        )
      })}
    </svg>
  )
}

export function DiagramFigure({ id }: { id: string }) {
  const ref = useRef<HTMLElement>(null)
  const spec = specs[id]

  // One moment of motion: draw the traces once when the figure first scrolls into view.
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    el.dataset.draw = 'pending'
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      requestAnimationFrame(() => (el.dataset.draw = 'done'))
      io.disconnect()
    }, { threshold: 0.3 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  if (!spec) return null
  return (
    <figure className="diagram" ref={ref}>
      <Svg l={vertical(spec)} label={spec.label} cls="dv" />
      <Svg l={horizontal(spec)} label={spec.label} cls="dh" />
      <figcaption>Diagram</figcaption>
    </figure>
  )
}
