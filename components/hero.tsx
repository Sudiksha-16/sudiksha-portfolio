"use client"

import { ArrowRight, Linkedin, Mail, Download } from "lucide-react"
import { useState, useEffect } from "react"

export default function Hero() {
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY < 100)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToAbout = () => {
    const aboutSection = document.getElementById("about")
    aboutSection?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center px-4 pt-20 bg-gradient-to-b from-background to-secondary/5 relative overflow-hidden"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
        <div
          className="absolute bottom-20 right-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        ></div>
      </div>

      <div className="text-center max-w-3xl mx-auto space-y-8 relative z-10">
        {/* Animated greeting */}
        <div className="inline-block">
          <span className="text-primary text-lg font-semibold animate-bounce">Welcome to my portfolio</span>
        </div>

        {/* Main heading */}
        <div className="space-y-4">
          <h1 className="text-5xl md:text-7xl font-bold text-balance">
            <span className="text-foreground">Hi, I'm </span>
            <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-pulse">
              Sudiksha
            </span>
          </h1>
          <p className="text-2xl md:text-3xl text-foreground/80 font-semibold">Software Developer | AI/ML | Full-Stack</p>
        </div>

        {/* Intro text */}
        <p className="text-lg text-foreground/60 max-w-2xl mx-auto leading-relaxed text-pretty">
          Computer Science student focused on AI, machine learning, and full-stack development, building intelligent, scalable, and real-world applications using modern technologies.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap gap-4 justify-center pt-8">
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 px-6 py-3 bg-primary text-background rounded-lg font-semibold hover:bg-primary/90 transition-all duration-300 hover:shadow-lg hover:shadow-primary/50"
          >
            View Projects
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 border border-primary/30 rounded-lg font-semibold text-foreground hover:bg-primary/10 transition-all duration-300 hover:border-primary/60"
          >
            Contact Me
          </a>
          <a
            href="/Sudiksha_Resume.pdf"
            download
            className="inline-flex items-center gap-2 px-6 py-3 border border-primary/30 rounded-lg font-semibold text-foreground hover:bg-primary/10 transition-all duration-300 hover:border-primary/60"
          >
            <Download size={20} />
            Resume
          </a>
        </div>

        {/* Social Links */}
        <div className="flex justify-center gap-6 pt-8">
          <a
            href="https://linkedin.com/in/sudiksha-d"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-lg bg-secondary/50 hover:bg-primary/20 transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-primary/30"
          >
            <Linkedin size={24} className="text-primary" />
          </a>
          <a
            href="mailto:sudiksha1604@gmail.com"
            className="p-3 rounded-lg bg-secondary/50 hover:bg-primary/20 transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-primary/30"
          >
            <Mail size={24} className="text-primary" />
          </a>
        </div>
      </div>

      {isVisible && (
        <button
          onClick={scrollToAbout}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce cursor-pointer hover:scale-110 transition-transform"
          aria-label="Scroll to about section"
        >
          <svg
            className="w-6 h-6 text-primary/70 hover:text-primary transition-colors"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </button>
      )}
    </section>
  )
}
