"use client"

import { useState, useEffect } from "react"

export default function About() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    const section = document.getElementById("about")
    if (section) observer.observe(section)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" className="py-20 px-4 bg-background relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-40 right-20 w-80 h-80 bg-accent/5 rounded-full blur-3xl animate-pulse"></div>
        <div
          className="absolute bottom-40 left-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1.5s" }}
        ></div>
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <h2 className="text-4xl font-bold mb-12 text-center">About Me</h2>

        <div
          className={`space-y-8 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          {/* Main about text */}
          <div className="bg-secondary/30 rounded-lg p-8 border border-secondary/50 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 hover:scale-105">
            <p className="text-foreground/80 leading-relaxed mb-6">
              I'm a Computer Science student at Keshav Memorial Institute of Technology with a specialization in AI &
              Machine Learning. My journey in tech has been driven by a passion for solving complex problems through
              intelligent systems and scalable software solutions.
            </p>
            <p className="text-foreground/80 leading-relaxed">
              From training machine learning models to developing and deploying full-stack applications, I enjoy working at the intersection of AI and real-world problem solving, constantly learning and experimenting with modern technologies.
            </p>
          </div>

          {/* Career Goals */}
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-secondary/30 rounded-lg p-6 border border-secondary/50 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 hover:scale-105">
              <h3 className="text-xl font-bold text-primary mb-4">Career Goals</h3>
              <ul className="space-y-2 text-foreground/70">
                <li className="flex items-start gap-3">
                  <span className="text-primary mt-1">→</span>
                  <span>Build AI-powered applications that solve real-world problems</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary mt-1">→</span>
                  <span>Contribute to cutting-edge ML and NLP research</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary mt-1">→</span>
                  <span>Develop scalable, production-ready systems</span>
                </li>
              </ul>
            </div>

            <div className="bg-secondary/30 rounded-lg p-6 border border-secondary/50 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 hover:scale-105">
              <h3 className="text-xl font-bold text-primary mb-4">Key Strengths</h3>
              <ul className="space-y-2 text-foreground/70">
                <li className="flex items-start gap-3">
                  <span className="text-accent mt-1">★</span>
                  <span>Full-stack development with modern frameworks</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent mt-1">★</span>
                  <span>Machine Learning & AI implementation</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent mt-1">★</span>
                  <span>Strong problem-solving and algorithmic thinking</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Personality */}
          <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg p-6 border border-primary/20 hover:from-primary/15 hover:to-accent/15 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10">
            <p className="text-foreground italic">
              "I'm driven by curiosity and a desire to continuously learn. I believe that great technology comes from
              understanding both the 'what' and the 'why' behind every problem."
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
