import { experienceData } from "@/data/portfolio-data"

export function Experience() {
  return (
    <section id="experience" className="bg-primary py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <p className="mb-3 text-sm uppercase tracking-[0.3em] text-accent">
          {experienceData.tagline}
        </p>
        <h2 className="font-serif text-4xl text-primary-foreground md:text-5xl text-balance">
          {experienceData.heading}
        </h2>

        <div className="mt-16 flex flex-col gap-16">
          {experienceData.jobs.map((job, jobIndex) => (
            <div key={jobIndex} className="relative border-l-2 border-accent/40 pl-8 md:pl-12">
              {/* Dot */}
              <div className="absolute -left-[9px] top-0 h-4 w-4 rounded-full border-2 border-accent bg-primary" />

              <div className="flex flex-col gap-2 md:flex-row md:items-start md:gap-12">
                <div className="shrink-0">
                  <p className="text-sm uppercase tracking-widest text-primary-foreground/60">
                    {job.period}
                  </p>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-medium text-primary-foreground">
                    {job.title}
                  </h3>
                  <p className="mt-1 text-sm text-primary-foreground/60">{job.department}</p>
                  <div className="mt-6 flex flex-col gap-4">
                    {job.responsibilities.map((item) => (
                      <div key={item} className="flex items-start gap-3">
                        <span className="mt-2 block h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        <p className="text-primary-foreground/80 leading-relaxed">{item}</p>
                      </div>
                    ))}
                  </div>

                  {/* Skills tags */}
                  <div className="mt-8 flex flex-wrap gap-2">
                    {job.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-sm border border-accent/30 px-3 py-1 text-xs uppercase tracking-wider text-accent"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
