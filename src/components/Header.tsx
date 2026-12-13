import { useEffect, useRef, useState } from 'react'
import logo from '../assets/logo.png'
import { projects } from '../data/site'
import { GlassFilter } from './GlassFilter'

const links = [
  { label: 'About', href: '#about' },
  ...(projects.length > 0 ? [{ label: 'Projects', href: '#projects' }] : []),
  { label: 'Contact', href: '#contact' },
]

// Only Chromium can bend the backdrop with an SVG filter. Other browsers get the plain blur.
const canRefract = 'userAgentData' in navigator

export function Header() {
  const bar = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState({ width: 0, height: 0 })

  useEffect(() => {
    if (!canRefract || !bar.current) return
    const observer = new ResizeObserver(([entry]) => {
      const box = entry.borderBoxSize[0]
      setSize({ width: Math.round(box.inlineSize), height: Math.round(box.blockSize) })
    })
    observer.observe(bar.current)
    return () => observer.disconnect()
  }, [])

  const refract = canRefract && size.width > 0

  return (
    <header className="pointer-events-none sticky top-4 z-50 my-4 flex justify-center">
      {refract && <GlassFilter id="nav-glass" {...size} />}
      <div
        ref={bar}
        className={`glass greeting-width pointer-events-auto flex min-w-max items-center justify-between gap-2 rounded-full py-1 pr-1 pl-4 sm:pl-7 ${refract ? 'glass-refract' : ''}`}
      >
        <a href="/" className="shrink-0">
          <img src={logo} alt="Legoray, home" width={434} height={145} className="h-7 w-auto sm:h-8" />
        </a>
        <nav aria-label="Main">
          <ul className="flex">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-flex min-h-11 items-center rounded-full px-2.5 text-sm font-medium text-accent-pale transition-colors hover:bg-accent hover:text-white focus-visible:-outline-offset-2 sm:px-5 sm:text-base"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
