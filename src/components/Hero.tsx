import { profile, resumeUrl } from '../data/site'
import { Portrait } from './Portrait'

const button =
  'inline-flex min-h-13 items-center justify-center rounded-full px-6 font-semibold transition-colors'
const outline = `${button} border-2 border-accent text-accent-soft hover:bg-accent hover:text-white`

export function Hero() {
  return (
    <section>
      <div className="shell pb-14 lg:pb-10">
        <h1 className="pt-4 text-center font-greeting font-semibold text-(length:--text-greeting) leading-[0.95] whitespace-nowrap lg:pt-0">
          {profile.greeting}
        </h1>
        <div className="mt-8 grid items-end lg:mt-6 gap-x-10 gap-y-10 lg:grid-cols-[1fr_clamp(22rem,100svh-11.4vw-11.5rem,36rem)_1fr]">
          <div className="lg:order-2">
            <Portrait />
          </div>
          <div className="lg:order-1 lg:pb-4">
            <p className="font-display text-2xl leading-tight font-bold text-balance">{profile.role}</p>
            <p className="mt-3 max-w-[40ch] leading-relaxed text-pretty">{profile.intro}</p>
          </div>
          <div className="flex flex-wrap gap-3 lg:order-3 lg:flex-col lg:items-end lg:pb-4">
            <a href="#contact" className={`${button} bg-accent text-white hover:bg-white hover:text-ground`}>
              Get in touch
            </a>
            {resumeUrl && (
              <a href={resumeUrl} target="_blank" rel="noreferrer" className={outline}>
                View résumé
              </a>
            )}
            <a href={profile.github} target="_blank" rel="noreferrer" className={outline}>
              See my GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
