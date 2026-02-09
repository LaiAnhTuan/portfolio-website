"use client"
import Image from "next/image"
import Link from "next/link"

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      {/* Background image with parallax effect */}
      <div className="absolute inset-0">
        <Image
          src="/image/anh_dai_dien.jpg"
          alt="Lai Anh Tuan - Hospitality Professional"
          fill
          className="object-cover scale-105 transition-transform duration-700 hover:scale-100"
          priority
          quality={90}
        />
        {/* Gradient overlay - more sophisticated */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-primary/60 to-black/70" />
        
        {/* Animated overlay elements */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(120,119,198,0.15),rgba(255,255,255,0))]" />
      </div>

      {/* Decorative elements */}
      <div className="absolute top-20 left-10 h-32 w-32 rounded-full bg-accent/10 blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-10 h-40 w-40 rounded-full bg-primary/10 blur-3xl animate-pulse delay-700" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        {/* Animated badge */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary-foreground/5 px-4 py-2 backdrop-blur-sm">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75"></span>
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent"></span>
          </span>
          <p className="text-xs uppercase tracking-[0.3em] text-primary-foreground/90 font-medium">
            Hospitality Professional
          </p>
        </div>

        {/* Main heading with gradient */}
        <h1 className="font-serif text-6xl leading-tight text-primary-foreground md:text-8xl lg:text-9xl text-balance mb-6 animate-fade-in">
          <span className="bg-gradient-to-r from-primary-foreground via-primary-foreground/90 to-primary-foreground bg-clip-text">
            Lai Anh Tuan
          </span>
        </h1>

        {/* Divider line */}
        <div className="mx-auto mb-8 h-px w-24 bg-gradient-to-r from-transparent via-accent to-transparent" />

        {/* Description with better typography */}
        <p className="mx-auto max-w-2xl text-lg leading-relaxed text-primary-foreground/90 md:text-xl lg:text-2xl font-light animate-fade-in-delay">
          Senior university student with a passion for delivering{" "}
          <span className="font-medium text-accent">exceptional guest experiences</span>
          {" "}and a commitment to excellence in hospitality.
        </p>

        {/* CTA Buttons - redesigned */}
        <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row animate-fade-in-delay-2">
          <Link
            href="#about"
            className="group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-accent px-10 py-4 text-sm font-semibold uppercase tracking-widest text-accent-foreground transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-accent/50"
          >
            <span className="relative z-10">Explore My Journey</span>
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-accent via-accent/90 to-accent opacity-0 transition-opacity group-hover:opacity-100" />
          </Link>
          
          <Link
            href="https://www.linkedin.com/in/lai-anh-tuan"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 rounded-full border-2 border-primary-foreground/30 bg-primary-foreground/5 px-10 py-4 text-sm font-semibold uppercase tracking-widest text-primary-foreground backdrop-blur-sm transition-all duration-300 hover:border-primary-foreground/60 hover:bg-primary-foreground/10 hover:scale-105"
          >
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              width="18" 
              height="18" 
              viewBox="0 0 24 24" 
              fill="currentColor" 
              className="transition-transform group-hover:scale-110"
            >
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
            </svg>
            Connect on LinkedIn
          </Link>
        </div>

        {/* Stats or highlights */}
        <div className="mt-16 grid grid-cols-3 gap-8 border-t border-primary-foreground/10 pt-8 animate-fade-in-delay-3">
          <div className="group cursor-default">
            <p className="text-3xl font-bold text-primary-foreground transition-colors group-hover:text-accent md:text-4xl">5+</p>
            <p className="mt-1 text-sm text-primary-foreground/60 uppercase tracking-wider">Years Experience</p>
          </div>
          <div className="group cursor-default">
            <p className="text-3xl font-bold text-primary-foreground transition-colors group-hover:text-accent md:text-4xl">100%</p>
            <p className="mt-1 text-sm text-primary-foreground/60 uppercase tracking-wider">Dedication</p>
          </div>
          <div className="group cursor-default">
            <p className="text-3xl font-bold text-primary-foreground transition-colors group-hover:text-accent md:text-4xl">∞</p>
            <p className="mt-1 text-sm text-primary-foreground/60 uppercase tracking-wider">Passion</p>
          </div>
        </div>
      </div>

      {/* Enhanced scroll indicator */}
      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2">
        <div className="flex flex-col items-center gap-2 animate-bounce">
          <p className="text-xs uppercase tracking-widest text-primary-foreground/50">Scroll</p>
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            width="24" 
            height="24" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            className="text-primary-foreground/60"
          >
            <path d="m6 9 6 6 6-6"/>
          </svg>
        </div>
      </div>

      {/* CSS for animations - add to your global CSS or Tailwind config */}
      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in {
          animation: fade-in 0.8s ease-out;
        }
        
        .animate-fade-in-delay {
          animation: fade-in 0.8s ease-out 0.2s backwards;
        }
        
        .animate-fade-in-delay-2 {
          animation: fade-in 0.8s ease-out 0.4s backwards;
        }
        
        .animate-fade-in-delay-3 {
          animation: fade-in 0.8s ease-out 0.6s backwards;
        }
        
        .delay-700 {
          animation-delay: 700ms;
        }
      `}</style>
    </section>
  )
}