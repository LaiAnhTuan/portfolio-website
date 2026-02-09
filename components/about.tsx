import { aboutData } from "@/data/portfolio-data"

export function About() {
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 md:grid-cols-2 md:gap-16 items-start">
          {/* Left column - heading */}
          <div>
            <p className="mb-3 text-sm uppercase tracking-[0.3em] text-accent">
              {aboutData.tagline}
            </p>
            <h2 className="font-serif text-4xl text-foreground md:text-5xl text-balance">
              {aboutData.heading}
            </h2>
          </div>

          {/* Right column - text */}
          <div className="flex flex-col gap-6">
            {aboutData.paragraphs.map((paragraph, index) => (
              <p key={index} className="text-lg leading-relaxed text-muted-foreground">
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        {/* Stat highlights */}
        <div className="mt-16 grid grid-cols-2 gap-8 md:grid-cols-4">
          {aboutData.stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-serif text-4xl text-foreground md:text-5xl">{stat.value}</p>
              <p className="mt-2 text-xs uppercase tracking-widest text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
