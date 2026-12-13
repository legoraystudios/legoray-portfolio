import { projects } from '../data/site'

export function Projects() {
  if (projects.length === 0) return null

  return (
    <section id="projects" className="border-t border-line">
      <div className="shell py-20 lg:py-28">
        <h2 className="text-4xl lg:text-5xl">Projects</h2>
        <ul className="mt-8 divide-y divide-line">
          {projects.map(({ name, description, stack, url }) => (
            <li key={name} className="grid gap-x-16 gap-y-3 py-8 first:pt-0 last:pb-0 lg:grid-cols-[1fr_1.6fr]">
              <h3 className="text-2xl">
                {url ? (
                  <a
                    href={url}
                    target="_blank"
                    rel="noreferrer"
                    className="underline decoration-accent decoration-3 underline-offset-6 transition-colors hover:text-accent-soft"
                  >
                    {name}
                  </a>
                ) : (
                  name
                )}
              </h3>
              <div>
                <p className="max-w-[60ch] text-lg leading-relaxed text-muted">{description}</p>
                <p className="mt-3 font-medium text-accent-soft">{stack.join(', ')}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
