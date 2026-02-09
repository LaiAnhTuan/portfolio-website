import Link from "next/link"

export function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 md:grid-cols-2 md:gap-16 items-start">
          <div>
            <p className="mb-3 text-sm uppercase tracking-[0.3em] text-accent">
              Contact
            </p>
            <h2 className="font-serif text-4xl text-foreground md:text-5xl text-balance">
              {"Let's Connect"}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              {"Whether you'd like to discuss opportunities in hospitality, share industry insights, or simply say hello \u2014 I'd love to hear from you."}
            </p>
          </div>

          <div className="flex flex-col gap-8">
            {/* LinkedIn */}
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-sm bg-accent/10">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-accent" aria-hidden="true">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </div>
              <div>
                <p className="text-sm uppercase tracking-widest text-muted-foreground">LinkedIn</p>
                <Link
                  href="https://www.linkedin.com/in/lai-anh-tuan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1 text-foreground transition-colors hover:text-accent"
                >
                  linkedin.com/in/lai-anh-tuan
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M7 7h10v10"/><path d="M7 17 17 7"/>
                  </svg>
                </Link>
              </div>
            </div>

            {/* Email placeholder */}
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-sm bg-accent/10">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent" aria-hidden="true">
                  <rect width="20" height="16" x="2" y="4" rx="2"/>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                </svg>
              </div>
              <div>
                <p className="text-sm uppercase tracking-widest text-muted-foreground">Email</p>
                <Link
                  href="mailto:laianhtuan@email.com"
                  className="mt-1 inline-flex items-center gap-1 text-foreground transition-colors hover:text-accent"
                >
                  laianhtuan@email.com
                </Link>
              </div>
            </div>

            {/* Location */}
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-sm bg-accent/10">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent" aria-hidden="true">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
              </div>
              <div>
                <p className="text-sm uppercase tracking-widest text-muted-foreground">Location</p>
                <p className="mt-1 text-foreground">Vietnam</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
