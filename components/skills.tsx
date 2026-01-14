"use client"

import { Code2, Brain, Database, Cloud } from "lucide-react"
import { useState, useEffect } from "react"

const skillCategories = [
  {
    title: "Languages",
    icon: Code2,
    skills: ["Python", "Java", "C++", "C", "JavaScript", "TypeScript"],
  },
  {
    title: "Web & Full Stack",
    icon: Code2,
    skills: ["React", "Next.js", "Node.js", "Express.js","REST APIs", "HTML5", "CSS3", "Bootstrap", "Tailwind CSS"],
  },
  {
    title: "AI, ML & Data Science",
    icon: Brain,
    skills: ["TensorFlow", "PyTorch", "Keras", "Scikit-learn", "NumPy", "Pandas", "NLP", "Transformers", "Matplotlib"],
  },
  {
    title: "Databases & Backend",
    icon: Database,
    skills: ["MongoDB", "MySQL", "REST APIs", "Express.js"],
  },
  {
    title: "DevOps & Cloud",
    icon: Cloud,
    skills: ["AWS", "Docker", "Git", "GitHub", "Jenkins"],
  },
  {
    title: "Tools & Platforms",
    icon: Code2,
    skills: ["Microsoft Excel", "Power BI", "Google Sheets", "Canva", "PowerPoint"],
  },
]

export default function Skills() {
  const [visibleSkills, setVisibleSkills] = useState<number[]>([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          skillCategories.forEach((_, idx) => {
            setTimeout(() => {
              setVisibleSkills((prev) => [...prev, idx])
            }, idx * 100)
          })
        }
      },
      { threshold: 0.1 },
    )

    const section = document.getElementById("skills")
    if (section) observer.observe(section)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="skills" className="py-20 px-4 bg-secondary/5 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-20 -right-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <h2 className="text-4xl font-bold mb-12 text-center">Technical Skills</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, idx) => {
            const Icon = category.icon
            return (
              <div
                key={category.title}
                className={`transition-all duration-500 transform ${
                  visibleSkills.includes(idx) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
              >
                <div className="bg-background rounded-lg p-6 border border-secondary/50 hover:border-primary/50 hover:bg-secondary/30 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 hover:scale-105 group h-full">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                      <Icon className="text-primary" size={24} />
                    </div>
                    <h3 className="text-lg font-bold text-foreground">{category.title}</h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium hover:bg-primary/20 transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
