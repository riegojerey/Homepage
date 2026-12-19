'use client'
import { Renderer } from '@openuidev/react-lang'
import { portfolioLibrary } from '../openui/library'

// Static OpenUI Lang program in, UI out. isStreaming is false: nothing is generated at runtime.
export function ProjectView({ source }: { source: string }) {
  return <Renderer response={source} library={portfolioLibrary} isStreaming={false} />
}
