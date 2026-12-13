import { certifications, stack } from '../data/site'

export function Stack() {
  return (
    <section className="bg-surface">
      <div className="shell py-20 lg:py-28">
        <h2 className="text-4xl lg:text-5xl">What I work with</h2>
        <dl className="mt-8 grid lg:mt-12 lg:grid-cols-5 lg:gap-8">
          {stack.map(({ area, tools }) => (
            <div
              key={area}
              className="grid grid-cols-[7rem_1fr] gap-4 border-t-2 border-line py-4 lg:block lg:pt-5 lg:pb-0"
            >
              <dt className="font-display text-xl font-bold lg:text-2xl">{area}</dt>
              <dd className="lg:mt-3">
                <ul className="flex flex-wrap gap-x-4 gap-y-1 text-muted lg:block lg:space-y-1">
                  {tools.map((tool) => (
                    <li key={tool}>{tool}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
          {certifications.length > 0 && (
            <div className="grid grid-cols-[7rem_1fr] gap-4 border-t-2 border-line py-4 lg:col-span-5 lg:mt-4 lg:grid-cols-5 lg:items-baseline lg:gap-8 lg:pt-5 lg:pb-0">
              <dt className="font-display text-xl font-bold lg:text-2xl">Certified</dt>
              <dd className="lg:col-span-4">
                <ul className="flex flex-wrap gap-x-8 gap-y-1 lg:text-lg">
                  {certifications.map((name) => (
                    <li key={name}>{name}</li>
                  ))}
                </ul>
              </dd>
            </div>
          )}
        </dl>
      </div>
    </section>
  )
}
