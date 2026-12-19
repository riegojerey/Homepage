'use client'
import { useEffect, useRef } from 'react'

type Node = { x: number; y: number; w: number; h: number; title: string; lines?: string[] }
type Trace = { d: string; from: [number, number]; to: [number, number]; cap: string; capAt: [number, number]; anchor?: 'end' }
type Spec = { w: number; h: number; label: string; nodes: Node[]; traces: Trace[] }

// Same four slots for every diagram: a zigzag that stays legible at 390 px wide.
const slot = (i: number, title: string, lines?: string[]): Node => ({ x: i % 2 ? 170 : 10, y: 10 + i * 130, w: 200, h: 84, title, lines })
const chain = (caps: [string, string, string]): Trace[] => [
  { d: 'M110 94 V182 H170', from: [110, 94], to: [170, 182], cap: caps[0], capAt: [120, 134] },
  { d: 'M270 224 V312 H210', from: [270, 224], to: [210, 312], cap: caps[1], capAt: [280, 270] },
  { d: 'M110 354 V442 H170', from: [110, 354], to: [170, 442], cap: caps[2], capAt: [120, 392] },
]

const specs: Record<string, Spec> = {
  tapin: {
    w: 380,
    h: 500,
    label:
      'Diagram of how tapin works. An NTAG 424 DNA tag, one per room, is tapped by the Kotlin Android app (NFC tap). The app sends the tap to the server, FastAPI with Postgres in Docker, over HTTPS. The server feeds the admin console (room map, alerts, reports) live.',
    nodes: [slot(0, 'Tag', ['NTAG 424 DNA', 'one per room']), slot(1, 'Android app', ['Kotlin, reads the tag']), slot(2, 'Server', ['FastAPI + Postgres', 'Docker']), slot(3, 'Admin console', ['room map, alerts,', 'reports'])],
    traces: chain(['NFC tap', 'HTTPS', 'live']),
  },
  alpr: {
    w: 380,
    h: 500,
    label:
      'Diagram of the ALPR setup. A camera sends images to ALPR running on CodeProject.AI. It passes plate text to Home Assistant, which checks the watched plates kept in the Flask Plate Manager.',
    nodes: [slot(0, 'Camera'), slot(1, 'ALPR', ['CodeProject.AI']), slot(2, 'Home Assistant'), slot(3, 'Plate Manager', ['Flask, watched plates'])],
    traces: chain(['image', 'plate text', 'watched plates']),
  },
  pid: {
    w: 420,
    h: 500,
    label:
      'Diagram of the ball-and-beam control loop. An ultrasonic sensor reads the ball distance and sends it to an Arduino running the PID loop. The Arduino sets the servo angle, the servo tilts the beam, and the ball position on the beam is fed back to the sensor.',
    nodes: [slot(0, 'Ultrasonic sensor', ['reads ball distance']), slot(1, 'Arduino', ['PID loop']), slot(2, 'Servo', ['tilts the beam']), slot(3, 'Beam', ['ping-pong ball'])],
    traces: [
      ...chain(['distance', 'angle', 'tilt']),
      { d: 'M370 442 H405 V52 H210', from: [370, 442], to: [210, 52], cap: 'ball position', capAt: [397, 300], anchor: 'end' },
    ],
  },
}

export const diagramIds = Object.keys(specs) as ['tapin', 'alpr', 'pid']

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
      <svg viewBox={`0 0 ${spec.w} ${spec.h}`} role="img" aria-label={spec.label}>
        {spec.traces.map((t) => (
          <g key={t.cap}>
            <path className="trace" d={t.d} pathLength={1} />
            <circle className="pad" cx={t.from[0]} cy={t.from[1]} r={4} />
            <circle className="pad" cx={t.to[0]} cy={t.to[1]} r={4} />
            <text className="cap" x={t.capAt[0]} y={t.capAt[1]} textAnchor={t.anchor ?? 'start'}>{t.cap}</text>
          </g>
        ))}
        {spec.nodes.map((n) => {
          const lines = n.lines ?? []
          return (
            <g className="node" key={n.title}>
              <rect x={n.x} y={n.y} width={n.w} height={n.h} rx={8} />
              <text className="t" x={n.x + 12} y={lines.length ? n.y + 30 : n.y + n.h / 2 + 5}>{n.title}</text>
              {lines.map((l, i) => (
                <text className="s" key={l} x={n.x + 12} y={n.y + 52 + i * 18}>{l}</text>
              ))}
            </g>
          )
        })}
      </svg>
      <figcaption>Diagram</figcaption>
    </figure>
  )
}
