export function Goals() {
  const milestones = [
    {
      step: "01",
      title: "Build a Strong Foundation",
      description:
        "Complete university education while gaining diverse hands-on experience in hotel operations and guest services.",
    },
    {
      step: "02",
      title: "Develop Expertise",
      description:
        "Pursue roles in reputable hotels and resorts, expanding knowledge across front office, F&B management, and event coordination.",
    },
    {
      step: "03",
      title: "Leadership & Management",
      description:
        "Advance into supervisory and management positions, leading teams to deliver outstanding hospitality experiences.",
    },
    {
      step: "04",
      title: "Industry Expert",
      description:
        "Become a fully-experienced hospitality professional, contributing to the industry through innovation, mentorship, and service excellence.",
    },
  ]

  return (
    <section id="goals" className="bg-card py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center">
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-accent">
            Vision
          </p>
          <h2 className="font-serif text-4xl text-card-foreground md:text-5xl text-balance">
            Long-Term Goals
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            My aspiration is to become an expert and fully-experienced professional in the hospitality field, driven by a commitment to service excellence and continuous growth.
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {milestones.map((milestone) => (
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
