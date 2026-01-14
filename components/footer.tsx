"use client"

import { Github, Linkedin, Mail, ArrowUp } from "lucide-react"

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer className="bg-secondary/10 border-t border-secondary/30 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Sudiksha
            </h3>
            <p className="text-foreground/60 text-sm">AI & Full-Stack Developer | Computer Science Student</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-foreground mb-4">Quick Links</h4>
            <div className="space-y-2">
              {[
                { name: "Home", href: "#hero" },
                { name: "Projects", href: "#projects" },
                { name: "About", href: "#about" },
                { name: "Contact", href: "#contact" },
              ].map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="block text-foreground/60 hover:text-primary transition-colors text-sm"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="font-bold text-foreground mb-4">Connect</h4>
            <div className="flex gap-4">
              <a
                href="https://linkedin.com/in/sudiksha-d"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-secondary/50 hover:bg-primary/20 text-primary rounded-lg transition-colors duration-300"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://github.com/Sudiksha-16"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-secondary/50 hover:bg-primary/20 text-primary rounded-lg transition-colors duration-300"
              >
                <Github size={20} />
              </a>
              <a
                href="mailto:sudiksha1604@gmail.com"
                className="p-3 bg-secondary/50 hover:bg-primary/20 text-primary rounded-lg transition-colors duration-300"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-secondary/30 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-foreground/60 text-sm">© 2026 Sudiksha. All rights reserved.</p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-4 py-2 bg-primary/10 hover:bg-primary/20 text-primary rounded-lg transition-colors duration-300"
          >
            <span className="text-sm font-semibold">Back to top</span>
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  )
}
