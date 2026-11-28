import type { SVGProps } from 'react'
import type { IconName } from '../content/navTree'

const base: SVGProps<SVGSVGElement> = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
}

export function NavIcon({ name, ...p }: { name: IconName } & SVGProps<SVGSVGElement>) {
  switch (name) {
    case 'home':
      return (
        <svg {...base} {...p}>
          <path d="M3.5 11 12 4l8.5 7" />
          <path d="M5.5 9.5V20h13V9.5" />
          <path d="M10 20v-5.5h4V20" />
        </svg>
      )
    case 'book':
      return (
        <svg {...base} {...p}>
          <path d="M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5Z" />
          <path d="M12 6.5v13" />
        </svg>
      )
    case 'sigma':
      return (
        <svg {...base} {...p}>
          <path d="M18 5.5H6.5l6 6.5-6 6.5H18" />
        </svg>
      )
    case 'layers':
      return (
        <svg {...base} {...p}>
          <path d="m12 3.5 9 4.5-9 4.5L3 8l9-4.5Z" />
          <path d="m3 12.5 9 4.5 9-4.5" />
          <path d="m3 16.5 9 4.5 9-4.5" />
        </svg>
      )
    case 'check':
      return (
        <svg {...base} {...p}>
          <rect x="5" y="4.5" width="14" height="16.5" rx="2" />
          <path d="M9 4.5V3.5h6v1" />
          <path d="m8.8 13 2.4 2.4 4-4.6" />
        </svg>
      )
    case 'users':
      return (
        <svg {...base} {...p}>
          <circle cx="12" cy="8" r="2.8" />
          <circle cx="5.5" cy="10" r="2.1" />
          <circle cx="18.5" cy="10" r="2.1" />
          <path d="M7 19c0-3 2.2-5 5-5s5 2 5 5" />
          <path d="M2.5 18c0-2.2 1.3-3.8 3.3-4" />
          <path d="M21.5 18c0-2.2-1.3-3.8-3.3-4" />
        </svg>
      )
    case 'bookmark':
      return (
        <svg {...base} {...p}>
          <path d="M6.5 3.5h11v17L12 16.5l-5.5 4Z" />
        </svg>
      )
  }
}

export const Chevron = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} strokeWidth={2} {...p}>
    <path d="m6 9 6 6 6-6" />
  </svg>
)
export const SearchIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} strokeWidth={1.8} {...p}>
    <circle cx="10.5" cy="10.5" r="6.5" />
    <path d="m20 20-4.9-4.9" />
  </svg>
)
export const MenuIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} strokeWidth={1.9} {...p}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
)
export const CloseIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} strokeWidth={1.9} {...p}>
    <path d="m6 6 12 12M18 6 6 18" />
  </svg>
)
export const CapIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} strokeWidth={1.5} {...p}>
    <path d="m12 4 10 4.5-10 4.5L2 8.5 12 4Z" />
    <path d="M6 11v4.5c0 1.4 2.7 3 6 3s6-1.6 6-3V11" />
    <path d="M22 8.5V14" />
  </svg>
)
export const SmallBook = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 40 28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden {...p}>
    <path d="M20 6C16 2.5 9 2 3 3v18c6-1 13-.5 17 3 4-3.5 11-4 17-3V3c-6-1-13-.5-17 3Z" />
    <path d="M20 6v18" />
    <path d="M7 8c3-.4 6 0 9 1.5M7 12.5c3-.4 6 0 9 1.5M33 8c-3-.4-6 0-9 1.5M33 12.5c-3-.4-6 0-9 1.5" strokeWidth="1.2" />
  </svg>
)
