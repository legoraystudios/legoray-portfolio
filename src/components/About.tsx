import { profile } from '../data/site'

export function About() {
  const [lead, ...rest] = profile.about

  return (
    <section id="about">
      <div className="shell grid gap-x-16 gap-y-6 py-20 lg:grid-cols-[1fr_2.2fr] lg:py-28">
        <h2 className="text-4xl lg:text-5xl">About me</h2>
        <div>
          <p className="max-w-[40ch] font-display text-xl leading-normal font-medium text-pretty sm:text-3xl sm:leading-normal">
            {lead}
          </p>
          {rest.map((paragraph) => (
            <p key={paragraph} className="mt-6 max-w-[62ch] text-muted leading-relaxed text-pretty">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}
