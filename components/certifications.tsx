export function Certifications() {
  const certs = [
    {
      title: "VSTEP",
      level: "C1",
      description:
        "Vietnamese Standardized Test of English Proficiency. Demonstrates advanced-level communication skills in listening, reading, writing, and speaking.",
      detail: "Effective Operational Proficiency",
    },
    {
      title: "EFSET",
      level: "C1",
      description:
        "EF Standard English Test. An internationally recognized assessment validating advanced English proficiency across all language skills.",
      detail: "Advanced English",
    },
  ]

  return (
    <section id="certifications" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <p className="mb-3 text-sm uppercase tracking-[0.3em] text-accent">
          Certifications
        </p>
        <h2 className="font-serif text-4xl text-foreground md:text-5xl text-balance">
          Language Proficiency
        </h2>

        <div className="mt-16 grid gap-8 md:grid-cols-2">
          {certs.map((cert) => (
            <div
              key={cert.title}
              className="group relative overflow-hidden rounded-sm border border-border bg-card p-8 transition-all hover:border-accent/50 md:p-10"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-xl font-medium text-card-foreground">{cert.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{cert.detail}</p>
                </div>
                <div className="flex h-16 w-16 items-center justify-center rounded-sm bg-accent/10">
                  <span className="font-serif text-2xl text-accent">{cert.level}</span>
                </div>
              </div>
              <p className="mt-6 leading-relaxed text-muted-foreground">
                {cert.description}
              </p>
              <div className="mt-6 h-1 w-12 bg-accent transition-all group-hover:w-20" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
