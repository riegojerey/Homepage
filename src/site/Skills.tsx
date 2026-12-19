'use client'
import { Tag, TagBlock } from '@openuidev/react-components'

const groups: [string, string[]][] = [
  ['Hardware', ['Circuit design (KiCad)', 'NI Multisim', 'PLCs (Delta, Siemens, Mitsubishi)', '3D printing and CAD']],
  ['Embedded', ['Arduino', 'Raspberry Pi', 'C/C++', 'NFC (NTAG 424 DNA)']],
  ['Software', ['Python', 'TypeScript/JavaScript', 'Kotlin', 'FastAPI', 'Flask', 'PostgreSQL']],
  ['Systems', ['Linux', 'Docker', 'Home Assistant', 'Proxmox']],
]

export function Skills() {
  return (
    <div className="skills">
      {groups.map(([name, items]) => (
        <div key={name}>
          <h3>{name}</h3>
          <TagBlock>
            {items.map((t) => (
              <Tag key={t} text={t} size="md" variant="neutral" />
            ))}
          </TagBlock>
        </div>
      ))}
    </div>
  )
}
