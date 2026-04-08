"use client"

import { useState } from "react"
import { Github, ExternalLink, X } from "lucide-react"
import Image from "next/image"

const projectsData = [
  {
    id: 1,
    title: "ArogyaAI – AI-Powered Diet Assistant",
    shortDesc: "A full-stack AI-powered nutrition platform for personalized meal planning, food tracking, and intelligent dietary insights.",
    image: "/images/ArogyaAI.png",
    description:
      "A comprehensive AI-driven nutrition coaching application that enables personalized meal planning, real-time food tracking, AI-based dietary recommendations, and health analytics.",
    problem:
      "Users often struggle to maintain a healthy diet due to lack of personalized guidance, difficulty in tracking daily nutrition, and limited visibility into their eating habits. Existing solutions lack intelligent insights and seamless user experience.",
    features: [
      "Secure authentication with JWT and bcrypt",
    "Personalized calorie and macronutrient calculation (BMR & TDEE)",
    "AI-generated meal plans using OpenAI",
    "Recipe integration and nutrition analysis via Spoonacular & Edamam APIs",
    "Food logging through search, manual entry, and image recognition",
    "AI-powered chatbot for personalized nutrition guidance",
    "Real-time dashboard for tracking calories and macros",
    "Weekly analytics, weight tracking, and progress visualization",
    "Streak system and gamification with achievements",
    "Location-based services for nearby restaurants and grocery stores"
    ],
    tech: ["React.js", "Express.js", "Node.js", "MongoDB", "OpenAI API",
    "Edamam API",
    "Spoonacular API",
    "Clarifai API",
    "Google Places API",
    "Chart.js",
    "Tailwind CSS"],
    github: "https://github.com/Sudiksha-16/ArogyaAI-AI-Diet-Assistant",
    demo: "#",
    duration: "Jan 2026 – Mar 2026",
  },
  {
    id: 2,
    title: "MeetNote – Intelligent Meeting Summarization System",
    shortDesc: "An AI-powered meeting intelligence platform that transforms meeting audio into structured summaries, action items, sentiment insights, and searchable AI-driven Q&A, enabling faster and clearer decision-making.",
    image: "/images/meetnote-project.png",
    description:
      "An end-to-end AI application for audio upload, transcription, translation, summarization, and sentiment analysis.",
    problem:
      "Meetings often produce long audio recordings that are time-consuming to review and difficult to extract actionable insights from. Teams struggle to quickly identify key discussions, decisions, and assigned tasks, especially in multilingual and distributed environments.",
    features: [
      "Audio upload and automated processing pipeline",
      "Speech-to-text transcription using Whisper",
      "Multilingual translation for global meetings",
      "LLM-based summarization with Gemma (Ollama)",
      "Action item extraction and sentiment analysis",
      "Multi-format export (PDF, CSV, JSON)",
      "Meeting-specific AI Q&A with hallucination control",
      "Interactive analytics dashboard",
    ],
    tech: ["Next.js", "React", "Node.js", "Python", "Whisper", "Gemma (Ollama)", "MongoDB"],
    github: "https://github.com/Sudiksha-16/MeetNote",
    demo: "#",
    duration: "Sep 2025 – Dec 2025",
  },
  {
    id: 3,
    title: "Cricket LLM",
    shortDesc: "A domain-specific Large Language Model–powered platform for cricket analytics, conversational insights, match summaries, and player profiling, combining real-time data scraping with an interactive full-stack web experience.",
    image: "/images/cricket-llm-project.jpeg",
    description:
      "A specialized language model trained on cricket data for summarizing matches, profiling players, and aggregating news.",
    problem: "Cricket data is spread across multiple sources, making it difficult for fans and analysts to access structured insights, historical trends, and contextual analysis in one place. Existing platforms lack intelligent interaction, personalization, and explainable AI-driven summaries..",
    features: [
      "Cricket-specific AI chatbot for stats, match insights, trivia, and predictions",
      "Domain-adapted LLM for match summaries, player profiling, and cricket news analysis",
      "Real-time data scraping from public cricket platforms (e.g., Cricbuzz, ESPNcricinfo)",
      "Historical performance analysis and trend exploration using scraped and API-based data",
      "Interactive AI-driven quiz engine with dynamic question generation and automated scoring",
      "Real-time statistics dashboard for scores, player records, and match summaries",
    ],
    tech: ["Hugging Face Transformers", "React", "Node.js", "MongoDB", "BeautifulSoup", "APIs"],
    github: "https://github.com/Sudiksha-16/Cricket-LLM",
    demo: "#",
    duration: "Apr 2024 – Jun 2024",
  },
  {
    id: 4,
    title: "Chest X-Ray Classifier",
    shortDesc: "A full-stack deep learning application that uses a custom-built Convolutional Neural Network implemented from scratch in NumPy to classify chest X-ray images as Normal or Pneumonia, with real-time predictions via a web interface.",
    image: "/images/chest-xray-project.jpg",
    description:
      "A full-stack web application with a custom CNN model for classifying chest X-rays as Normal or Pneumonia.",
    problem: "Early detection of pneumonia from chest X-ray images is critical but often relies on black-box deep learning frameworks. This project demonstrates how core CNN concepts can be implemented from scratch while still delivering accurate and interpretable medical image classification",
    features: [
      "Fully custom CNN implemented from scratch using NumPy",
      "Image preprocessing and normalization pipeline for chest X-ray data",
      "Binary classification of X-ray images into Normal and Pneumonia",
      "Model persistence using Pickle for fast inference without retraining",
      "Full-stack web interface built with Next.js for real-time image upload and prediction",
    ],
    tech: ["Python", "NumPy", "TensorFlow", "Next.js", "Tailwind CSS", "Pickle"],
    github: "https://github.com/Sudiksha-16/chest-xray-classifier",
    demo: "#",
    duration: "Jul 2025",
  },
  {
    id: 5,
    title: "NLP News Analyzer",
    shortDesc: "A full-stack NLP-based web application that performs real-time sentiment analysis and news category classification, enabling users to quickly understand the tone and context of news content through an intuitive interface.",
    image: "/images/news.png",
    description:
      "A full-stack NLP-based web application that performs real-time sentiment analysis and news category classification, enabling users to quickly understand the tone and context of news content through an intuitive interface.",
    problem: "With the rapid growth of online news, users often struggle to quickly identify the sentiment and category of news content. Manually analyzing tone and context is time-consuming, highlighting the need for automated NLP-based tools for faster content understanding.",
    features: [
      "Real-time sentiment analysis (Positive, Negative, Neutral) using TextBlob",
      "News headline category classification using TF-IDF + Logistic Regression",
      "Pre-trained machine learning model for fast inference",
      "Light/Dark mode toggle for improved user experience",
      "Efficient model persistence using Joblib",
    ],
    tech: ["React.js", "CSS3", "Fetch API", "Flask", "Python", "TextBlob", "Scikit-learn", "TF-IDF Vectorizer", "Logistic Regression"],
    github: "https://github.com/Sudiksha-16/NLP-News-Analyzer",
    demo: "#",
    duration: "Aug 2025",
  },
  {
    id: 6,
    title: "TypeGo",
    shortDesc: "A full-stack typing speed test web application inspired by MonkeyType that helps users measure, track, and improve typing speed and accuracy through real-time feedback, score history, and competitive leaderboards.",
    image: "/images/type.png",
    description:
      "A full-stack typing speed test web application inspired by MonkeyType that helps users measure, track, and improve typing speed and accuracy through real-time feedback, score history, and competitive leaderboards.",
    problem: "Many typing practice tools lack personalization, progress tracking, and competitive elements that keep users engaged. TypeGo addresses this by providing real-time performance metrics, user-specific history, and leaderboards to motivate consistent improvement.",
    features: [
      "Real-time typing test with WPM and accuracy calculation",
      "Character-level tracking for detailed performance feedback",
      "Dynamic word generation for every test session",
      "Timer-based tests with live visual feedback",
      "Personalized typing history and performance tracking",
    ],
    tech: ["React.js", "CSS3", "JavaScript", "Axios", "Node.js", "Express.js", "MongoDB", "bcrypt", "JWT", "CORS"],
    github: "https://github.com/Sudiksha-16/TypeGo",
    demo: "#",
    duration: "Aug 2025 – Sep 2025",
  },
  {
    id: 7,
    title: "Real Estate Marketplace",
    shortDesc: "A full-stack real estate marketplace application built using the MERN stack that enables users to search, list, and auction properties, providing a secure and interactive platform for buyers and sellers.",
    image: "/images/realestate.avif",
    description:
      "A full-stack real estate marketplace application built using the MERN stack that enables users to search, list, and auction properties, providing a secure and interactive platform for buyers and sellers.",
    problem: "Finding, listing, and transacting real estate properties often involves fragmented platforms and limited transparency. This project addresses the need for a unified digital marketplace where users can securely explore properties, list their own, and participate in property auctions in real time.",
    features: [
      "Secure user authentication with login and signup functionality",
      "Property search based on locality and BHK (Bedroom, Hall, Kitchen)",
      "User-driven property listing for sale or rent",
      "Centralized dashboard for managing listed and auctioned properties",
      "Live auction participation for listed properties",
    ],
    tech: ["React.js", "CSS3", "HTML", "Axios", "Express.js", "MongoDB"],
    github: "https://github.com/Sudiksha-16/Real-Estate-Marketplace",
    demo: "#",
    duration: "Mar 2024 – Apr 2024",
  },
  {
    id: 8,
    title: "Desktop Voice Assistant",
    shortDesc: "A Python-based desktop voice assistant that enables users to perform everyday tasks through voice commands, including information retrieval, media control, system actions, and language translation.",
    image: "/images/Desktop.jpg",
    description:
      "A Python-based desktop voice assistant that enables users to perform everyday tasks through voice commands, including information retrieval, media control, system actions, and language translation.",
    problem: "Performing routine desktop tasks often requires manual interaction, which can be inefficient and inconvenient. This project addresses the need for a hands-free, voice-controlled assistant that simplifies common actions and enhances user productivity on desktop systems.",
    features: [
      "Voice command recognition for hands-free interaction",
      "Text-to-speech responses for natural user communication",
      "Current time and date retrieval",
      "Wikipedia search with summarized responses",
      "Web browsing support (YouTube, Google, Stack Overflow, etc.)",
      "Media playback from a local directory",
      "Screenshot capture and saving",
      "Multi-language text translation support",
      "Memory feature to store and recall user-provided information",
    ],
    tech: ["Python", "SpeechRecognition", "pyttsx3", "Wikipedia API", "Google Translate API", "PyAutoGUI"],
    github: "https://github.com/Sudiksha-16/Desktop-voice-assistant",
    demo: "#",
    duration: "Oct 2023 – Dec 2023",
  },
]

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<(typeof projectsData)[0] | null>(null)

  return (
    <section id="projects" className="py-20 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-center">Featured Projects</h2>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {projectsData.map((project) => (
            <div key={project.id} onClick={() => setSelectedProject(project)} className="group cursor-pointer">
              <div className="relative h-full bg-secondary/30 rounded-lg overflow-hidden border border-secondary/50 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 hover:scale-105 flex flex-col">
                <div className="relative h-48 overflow-hidden bg-secondary/50">
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-100" />
                </div>

                {/* Background accent */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="relative z-10 p-6 space-y-4 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-foreground/60 text-sm flex-1">{project.shortDesc}</p>

                  {/* Tech tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tech.slice(0, 3).map((tech) => (
                      <span key={tech} className="px-2 py-1 bg-primary/10 text-primary rounded text-xs font-medium">
                        {tech}
                      </span>
                    ))}
                    {project.tech.length > 3 && (
                      <span className="px-2 py-1 bg-primary/10 text-primary rounded text-xs font-medium">
                        +{project.tech.length - 3}
                      </span>
                    )}
                  </div>

                  {/* View more indicator */}
                  <div className="pt-4 flex items-center gap-2 text-primary font-semibold text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span>View Details</span>
                    <ExternalLink size={16} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal */}
        {selectedProject && (
          <div
            className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 animate-in fade-in duration-300"
            onClick={() => setSelectedProject(null)}
          >
            <div
              className="bg-background rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-primary/30 animate-in scale-in-95 duration-300"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={selectedProject.image || "/placeholder.svg"}
                  alt={selectedProject.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
              </div>

              {/* Close button */}
              <div className="sticky top-0 flex justify-between items-center px-6 py-4 border-b border-secondary/50 bg-background/80 backdrop-blur-sm">
                <h2 className="text-2xl font-bold text-foreground">{selectedProject.title}</h2>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-2 hover:bg-secondary/50 rounded-lg transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Content */}
              <div className="p-6 space-y-6">
                {/* Problem */}
                <div>
                  <h3 className="text-lg font-bold text-primary mb-2">Problem Statement</h3>
                  <p className="text-foreground/70">{selectedProject.problem}</p>
                </div>

                {/* Features */}
                <div>
                  <h3 className="text-lg font-bold text-primary mb-3">Key Features</h3>
                  <ul className="space-y-2">
                    {selectedProject.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-foreground/70">
                        <span className="text-accent mt-1">✓</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack */}
                <div>
                  <h3 className="text-lg font-bold text-primary mb-3">Tech Stack</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Duration */}
                <div className="text-sm text-foreground/60">{selectedProject.duration}</div>

                {/* Links */}
                <div className="flex gap-4 pt-4">
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-primary/10 hover:bg-primary/20 text-primary rounded-lg font-semibold transition-colors duration-300"
                  >
                    <Github size={20} />
                    GitHub
                  </a>
                  {selectedProject.demo !== "#" && (
                    <a
                      href={selectedProject.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 bg-accent/10 hover:bg-accent/20 text-accent rounded-lg font-semibold transition-colors duration-300"
                    >
                      <ExternalLink size={20} />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
