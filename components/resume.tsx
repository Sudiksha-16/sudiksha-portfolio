"use client"

import { Download, FileText } from "lucide-react"

export default function Resume() {
  return (
    <section id="resume" className="py-20 px-4 bg-secondary/5">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-center">Resume</h2>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Resume Preview Card */}
          <div className="bg-background rounded-lg p-8 border border-secondary/50 hover:border-primary/50 transition-colors duration-300">
            <div className="flex items-start gap-4 mb-6">
              <FileText className="text-primary mt-1" size={32} />
              <div>
                <h3 className="text-xl font-bold text-foreground">Full Resume</h3>
                <p className="text-foreground/60 text-sm mt-1">
                  Download or view my complete resume
                </p>
              </div>
            </div>

            {/* Preview Box */}
            <div className="bg-secondary/50 rounded p-4 mb-6 h-48 overflow-y-auto border border-secondary/30">
              <p className="text-foreground/70 text-sm whitespace-pre-wrap font-mono">
{`SUDIKSHA
Hyderabad | +91 9247987727 | sudiksha1604@gmail.com
linkedin.com/in/sudiksha-d | github.com/Sudiksha-16

PROFESSIONAL SUMMARY
Computer Science undergraduate specializing in AI & ML with experience
in full-stack development and intelligent systems.

EDUCATION
B.E. in Computer Science & Engineering (AI & ML)
Keshav Memorial Institute of Technology
CGPA: 8.5 / 10 | Expected June 2026

TECHNICAL SKILLS
Python, Java, JavaScript, React, Next.js, Node.js, AI/ML, MongoDB`}
              </p>
            </div>

            {/* PDF Button */}
            <a
              href="/Sudiksha_resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-primary hover:bg-primary/90 text-background rounded-lg font-semibold transition-colors duration-300"
            >
              <Download size={20} />
              View / Download Resume
            </a>
          </div>

          {/* Resume Highlights */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-foreground mb-6">
              Resume Highlights
            </h3>

            <div className="bg-background rounded-lg p-6 border border-secondary/50 hover:border-primary/50 transition-colors duration-300">
              <h4 className="font-bold text-primary mb-3">🎓 Education</h4>
              <p className="text-foreground/70 text-sm">
                B.E. in Computer Science (AI & ML), KMIT Hyderabad <br />
                CGPA: 8.5 / 10 | Expected June 2026
              </p>
            </div>

            <div className="bg-background rounded-lg p-6 border border-secondary/50 hover:border-primary/50 transition-colors duration-300">
              <h4 className="font-bold text-primary mb-3">💻 Core Expertise</h4>
              <p className="text-foreground/70 text-sm">
                Full-stack development, AI & ML applications, data analysis,
                REST APIs, scalable system design
              </p>
            </div>

            <div className="bg-background rounded-lg p-6 border border-secondary/50 hover:border-primary/50 transition-colors duration-300">
              <h4 className="font-bold text-primary mb-3">🏆 Certifications</h4>
              <p className="text-foreground/70 text-sm">
                IBM, Microsoft, Cognitive Class certifications in Generative AI,
                Data Science, Cloud Computing
              </p>
            </div>

            <div className="bg-background rounded-lg p-6 border border-secondary/50 hover:border-primary/50 transition-colors duration-300">
              <h4 className="font-bold text-primary mb-3">🚀 Project Experience</h4>
              <p className="text-foreground/70 text-sm">
                Built end-to-end AI-powered applications including LLM systems,
                NLP tools, and real-time full-stack platforms
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
