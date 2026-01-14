"use client"

import type React from "react"

import { useState } from "react"
import { Mail, Phone, MapPin, Send } from "lucide-react"

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Email would typically be sent to a backend service
    console.log("Form submitted:", formData)
    setIsSubmitted(true)
    setTimeout(() => {
      setIsSubmitted(false)
      setFormData({ name: "", email: "", message: "" })
    }, 3000)
  }

  return (
    <section id="contact" className="py-20 px-4 bg-background">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-center">Get In Touch</h2>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact Information */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-foreground mb-6">Contact Information</h3>

            <div className="flex items-start gap-4">
              <div className="p-3 bg-primary/10 rounded-lg mt-1">
                <Mail className="text-primary" size={24} />
              </div>
              <div>
                <h4 className="font-bold text-foreground mb-1">Email</h4>
                <a
                  href="mailto:sudiksha1604@gmail.com"
                  className="text-foreground/70 hover:text-primary transition-colors"
                >
                  sudiksha1604@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 bg-primary/10 rounded-lg mt-1">
                <Phone className="text-primary" size={24} />
              </div>
              <div>
                <h4 className="font-bold text-foreground mb-1">Phone</h4>
                <a href="tel:+919247987727" className="text-foreground/70 hover:text-primary transition-colors">
                  +91 9247987727
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 bg-primary/10 rounded-lg mt-1">
                <MapPin className="text-primary" size={24} />
              </div>
              <div>
                <h4 className="font-bold text-foreground mb-1">Location</h4>
                <p className="text-foreground/70">Hyderabad, India</p>
              </div>
            </div>

            <div className="border-t border-secondary/30 pt-6 mt-6">
              <h4 className="font-bold text-foreground mb-4">Connect With Me</h4>
              <div className="flex gap-4">
                <a
                  href="https://linkedin.com/in/sudiksha-d"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-primary/10 hover:bg-primary/20 text-primary rounded-lg font-semibold transition-colors duration-300"
                >
                  LinkedIn
                </a>
                <a
                  href="https://github.com/Sudiksha-16"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-primary/10 hover:bg-primary/20 text-primary rounded-lg font-semibold transition-colors duration-300"
                >
                  GitHub
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <h3 className="text-2xl font-bold text-foreground mb-6">Send Me a Message</h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-foreground font-semibold mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-secondary/30 border border-secondary/50 rounded-lg text-foreground placeholder-foreground/50 focus:outline-none focus:border-primary/50 focus:bg-secondary/50 transition-colors duration-300"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-foreground font-semibold mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-secondary/30 border border-secondary/50 rounded-lg text-foreground placeholder-foreground/50 focus:outline-none focus:border-primary/50 focus:bg-secondary/50 transition-colors duration-300"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-foreground font-semibold mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 bg-secondary/30 border border-secondary/50 rounded-lg text-foreground placeholder-foreground/50 focus:outline-none focus:border-primary/50 focus:bg-secondary/50 transition-colors duration-300 resize-none"
                  placeholder="Your message..."
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-primary hover:bg-primary/90 text-background rounded-lg font-semibold transition-colors duration-300"
              >
                <Send size={20} />
                Send Message
              </button>

              {isSubmitted && (
                <div className="p-4 bg-accent/10 border border-accent/30 rounded-lg text-accent text-center animate-in fade-in duration-300">
                  ✓ Message received! I'll get back to you soon.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
