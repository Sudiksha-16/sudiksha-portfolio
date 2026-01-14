import { Trophy, ExternalLink } from "lucide-react"

const certifications = [
  {
    title: "Python for Data Science",
    platform: "IBM",
    year: "2026",
    skills: "Python, NumPy, Pandas, EDA, Data Analysis",
    link: "https://courses.cognitiveclass.ai/certificates/7066bcc88d21404ebac9473428380e21",
  },
  {
    title: "Cloud Computing Fundamentals",
    platform: "IBM",
    year: "2025",
    skills: "IaaS, PaaS, SaaS, Cloud Architecture",
    link: "/images/Certificate.jpg",
  },
  {
    title: "Introduction to Generative AI",
    platform: "Microsoft",
    year: "2025",
    skills: "LLMs, Transformers, Responsible AI",
    link: "https://learn.microsoft.com/en-us/users/sudikshad-1567/achievements/e5anzwap?ref=https%3A%2F%2Fwww.linkedin.com%2F",
  },
  {
    title: "Prompt Engineering for Everyone",
    platform: "Cognitive Class",
    year: "2025",
    skills: "LLM Prompting, Few-Shot Learning, Hallucination Control",
    link: "https://courses.cognitiveclass.ai/certificates/0abea0a097f94795b4e2d9efae7eea45",
  },
  {
    title: "Cricket LLM – Project School Certification",
    platform: "Keshav Memorial Institute of Technology",
    year: "2024",
    skills:
      "Domain-specific LLM development, cricket data analysis, web scraping, API integration, full-stack development, AI-powered chat systems",
    link: "/images/22BD1A662C_PScertificate.pdf", // place PDF in public/certificates/
  },
]

export default function Certifications() {
  return (
    <section id="certifications" className="py-20 px-4 bg-background">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-center">
          Certifications
        </h2>

        <div className="space-y-4">
          {certifications.map((cert, idx) => (
            <div
              key={idx}
              className="bg-secondary/30 rounded-lg p-6 border border-secondary/50 
                         hover:border-primary/50 transition-all duration-300 
                         hover:shadow-lg hover:shadow-primary/10"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 bg-accent/10 rounded-lg mt-1">
                  <Trophy className="text-accent" size={22} />
                </div>

                <div className="flex-1">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                    <div>
                      <h3 className="text-lg font-bold text-foreground">
                        {cert.title}
                      </h3>
                      <p className="text-primary font-semibold text-sm mt-1">
                        {cert.platform} • {cert.year}
                      </p>
                    </div>
                  </div>

                  <p className="text-foreground/70 text-sm mt-3">
                    <span className="font-semibold">Skills Gained:</span>{" "}
                    {cert.skills}
                  </p>

                  {/* 🔗 Certificate Link */}
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 mt-3 
                               text-sm font-semibold text-accent 
                               hover:text-primary hover:underline transition-colors"
                  >
                    View Certificate <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
