"use client"

import { useEffect } from "react"
import { X, Github, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"

export interface Project {
  title: string
  description: string
  tech: string[]
  role: string
  highlight: string
  github: string
  details?: string
  media?: {
    type: "image" | "video"
    src: string
    alt?: string
  }
}

interface ProjectModalProps {
  project: Project | null
  onClose: () => void
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (project) {
      document.body.style.overflow = "hidden"
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [project])

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose()
      }
    }
    window.addEventListener("keydown", handleEscape)
    return () => window.removeEventListener("keydown", handleEscape)
  }, [onClose])

  if (!project) return null

  return (
    <div
      className="fixed inset-x-0 top-16 bottom-0 z-[100] flex items-center justify-center"
      onClick={onClose}
    >
      {/* Background with grid pattern */}
      <div
        className="absolute inset-0"
        style={{
          backgroundColor: "oklch(0.85 0.04 220 / 0.95)",
          backgroundImage: `
            linear-gradient(to right, oklch(0.75 0.06 220 / 0.4) 1px, transparent 1px),
            linear-gradient(to bottom, oklch(0.75 0.06 220 / 0.4) 1px, transparent 1px)
          `,
          backgroundSize: "24px 24px",
        }}
      />

      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-10 p-2 rounded-full bg-card/80 hover:bg-card text-navy transition-colors"
        aria-label="閉じる"
      >
        <X className="w-6 h-6" />
      </button>

      {/* Content */}
      <div
        className="relative w-full max-w-2xl mx-4 max-h-[calc(100vh-8rem)] overflow-y-auto bg-card rounded-2xl shadow-xl p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-2xl md:text-3xl font-bold text-navy mb-4">
          {project.title}
        </h2>

        {/* Media (Image or Video) */}
        {project.media && (
          <div className="mb-6 rounded-xl overflow-hidden border border-border">
            {project.media.type === "image" ? (
              <img
                src={project.media.src}
                alt={project.media.alt || project.title}
                className="w-full h-auto object-cover"
              />
            ) : (
              <video
                src={project.media.src}
                controls
                className="w-full h-auto"
                poster={project.media.alt}
              >
                お使いのブラウザは動画再生に対応していません。
              </video>
            )}
          </div>
        )}

        <p className="text-muted-foreground mb-6">{project.description}</p>

        {/* Details */}
        {project.details && (
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-navy mb-2">詳細説明</h3>
            <p className="text-sm text-muted-foreground whitespace-pre-line">
              {project.details}
            </p>
          </div>
        )}

        {/* Tech Stack */}
        <div className="mb-6">
          <h3 className="text-sm font-semibold text-navy mb-2">使用技術</h3>
          <div className="flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="px-3 py-1.5 text-sm bg-sky-light/50 text-sky-dark rounded-lg"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Role */}
        <div className="mb-6">
          <h3 className="text-sm font-semibold text-navy mb-2">担当</h3>
          <p className="text-sm text-muted-foreground">{project.role}</p>
        </div>

        {/* Highlight */}
        <div className="mb-8">
          <h3 className="text-sm font-semibold text-navy mb-2">工夫した点</h3>
          <p className="text-sm text-muted-foreground">{project.highlight}</p>
        </div>

        {/* Links */}
        <div className="flex gap-3">
          <Button
            asChild
            className="bg-sky-medium hover:bg-sky-dark text-white rounded-xl"
          >
            <a href={project.github} target="_blank" rel="noopener noreferrer">
              <Github className="w-4 h-4 mr-2" />
              GitHub
            </a>
          </Button>
          {project.demo && (
            <Button
              asChild
              variant="outline"
              className="border-2 border-sky-medium/50 text-sky-dark hover:bg-sky-light rounded-xl"
            >
              <a href={project.demo} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="w-4 h-4 mr-2" />
                Demo
              </a>
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
