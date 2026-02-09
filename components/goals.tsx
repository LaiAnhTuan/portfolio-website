import { goalsData } from "@/data/portfolio-data"

export function Goals() {
  return (
    <section id="goals" className="bg-card py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center">
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-accent">
            {goalsData.tagline}
          </p>
          <h2 className="font-serif text-4xl text-card-foreground md:text-5xl text-balance">
            {goalsData.heading}
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            {goalsData.description}
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {goalsData.milestones.map((milestone) => (
            <div key={milestone.step} className="group relative">
              <p className="font-serif text-5xl text-accent/20 transition-colors group-hover:text-accent/40">
                {milestone.step}
              </p>
              <h3 className="mt-4 text-lg font-medium text-card-foreground">
                {milestone.title}
              </h3>
              <p className="mt-3 leading-relaxed text-muted-foreground text-sm">
                {milestone.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
