"use client"

import { Award } from "lucide-react"
import { useState, useEffect } from "react"

export default function Education() {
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

    const section = document.getElementById("education")
    if (section) observer.observe(section)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="education" className="py-20 px-4 bg-secondary/5 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-pulse"></div>
        <div
          className="absolute bottom-20 right-10 w-80 h-80 bg-accent/5 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        ></div>
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <h2 className="text-4xl font-bold mb-12 text-center">Education</h2>

        <div
          className={`transition-all duration-1000 transform ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="bg-background rounded-lg p-8 border border-secondary/50 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 hover:scale-105">
            <div className="flex items-start gap-6">
              <div className="p-4 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                <Award className="text-primary" size={32} />
              </div>

              <div className="flex-1 space-y-4">
                <div>
                  <h3 className="text-2xl font-bold text-foreground">
                    Bachelor of Engineering in Computer Science and Engineering
                  </h3>
                  <p className="text-primary font-semibold text-lg mt-2">Specialization: AI & Machine Learning</p>
                </div>

                <div className="space-y-2">
                  <p className="text-foreground/80">
                    <span className="font-semibold">Institution:</span> Keshav Memorial Institute of Technology,
                    Hyderabad
                  </p>
                  <p className="text-foreground/80">
                    <span className="font-semibold">Expected Graduation:</span> June 2026
                  </p>
                  <p className="text-accent font-semibold text-lg">CGPA: 8.6 / 10</p>
                </div>

                <div>
                  <h4 className="font-semibold text-foreground mb-3">Relevant Coursework</h4>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "Data Structures & Algorithms",
                      "Software Engineering",
                      "DBMS",
                      "Web Technologies",
                      "Artificial Intelligence",
                      "Machine Learning",
                      "Deep Learning",
                      "Natural Language Processing",
                      "Statistics for Data Science",
                    ].map((course) => (
                      <span
                        key={course}
                        className="px-3 py-1 bg-secondary/50 text-foreground/70 rounded-full text-sm font-medium hover:bg-primary/10 hover:text-primary transition-all duration-300"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
