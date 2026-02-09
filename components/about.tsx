export function About() {
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 md:grid-cols-2 md:gap-16 items-start">
          {/* Left column - heading */}
          <div>
            <p className="mb-3 text-sm uppercase tracking-[0.3em] text-accent">
              About
            </p>
            <h2 className="font-serif text-4xl text-foreground md:text-5xl text-balance">
              Dedicated to the Art of Hospitality
            </h2>
          </div>

          {/* Right column - text */}
          <div className="flex flex-col gap-6">
            <p className="text-lg leading-relaxed text-muted-foreground">
              {"I'm Lai Anh Tuan, a senior university student building a career in the hospitality industry. My journey started with a genuine love for connecting with people and creating welcoming environments \u2014 values I bring to every interaction."}
            </p>
            <p className="text-lg leading-relaxed text-muted-foreground">
              With 7 months of hands-on experience as a Hotel Receptionist, I have developed strong skills in guest relations, front desk operations, and cross-cultural communication. My C1-level proficiency in English (certified through both VSTEP and EFSET) allows me to serve international guests with confidence and clarity.
            </p>
            <p className="text-lg leading-relaxed text-muted-foreground">
              {"I believe that true hospitality is about anticipating needs, exceeding expectations, and creating memorable moments for every guest."}
            </p>
          </div>
        </div>

        {/* Stat highlights */}
        <div className="mt-16 grid grid-cols-2 gap-8 md:grid-cols-4">
          {[
            { value: "C1", label: "VSTEP Level" },
            { value: "C1", label: "EFSET Level" },
            { value: "7", label: "Months Experience" },
            { value: "Senior", label: "University Year" },
          ].map((stat) => (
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
