import { useEffect, useState } from 'react'
import { profile } from '../data/site'
import { GitHubIcon, LinkedInIcon } from './Icons'

type CopyState = 'idle' | 'copied' | 'failed'

const copyLabel: Record<CopyState, string> = {
  idle: 'Copy email',
  copied: 'Copied',
  failed: 'Couldn’t copy',
}

const social = 'inline-flex min-h-11 items-center gap-2.5 font-medium text-accent-soft decoration-2 underline-offset-6 hover:underline'

export function Contact() {
  const [copyState, setCopyState] = useState<CopyState>('idle')

  useEffect(() => {
    if (copyState === 'idle') return
    const timer = setTimeout(() => setCopyState('idle'), 2000)
    return () => clearTimeout(timer)
  }, [copyState])

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopyState('copied')
    } catch {
      setCopyState('failed')
    }
  }

  return (
    <section id="contact" className="bg-surface">
      <div className="shell py-20 lg:py-28">
        <h2 className="text-xl font-semibold text-ink">Have something in mind? Write to me.</h2>
        <div className="mt-4 flex flex-wrap items-center gap-x-8 gap-y-6">
          <a
            href={`mailto:${profile.email}`}
            className="font-display text-accent-soft text-[clamp(1.7rem,8.5vw,5rem)] leading-tight font-bold tracking-tight decoration-4 underline-offset-8 hover:underline"
          >
            {profile.email}
          </a>
          <button
            type="button"
            onClick={copyEmail}
            className="min-h-11 min-w-36 cursor-pointer rounded-full bg-accent px-5 font-semibold text-white transition-colors hover:bg-white hover:text-ground"
          >
            <span aria-live="polite">{copyLabel[copyState]}</span>
          </button>
        </div>
        <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-2">
          <li>
            <a href={profile.github} target="_blank" rel="noreferrer" className={social}>
              <GitHubIcon /> GitHub
            </a>
          </li>
          <li>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className={social}>
              <LinkedInIcon /> LinkedIn
            </a>
          </li>
        </ul>
      </div>
    </section>
  )
}
