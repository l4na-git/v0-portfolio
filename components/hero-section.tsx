import { Github, Twitter, FileText } from "lucide-react"
import { TerminalUI } from "./terminal-ui"
import { Button } from "@/components/ui/button"

const socialLinks = [
  { name: "GitHub", href: "https://github.com", icon: Github },
  { name: "X", href: "https://x.com", icon: Twitter },
  { name: "note", href: "https://note.com", icon: FileText },
]

export function HeroSection() {
  return (
    <section className="min-h-screen flex items-center justify-center py-20 px-6 md:px-12 lg:px-20 xl:px-32">
      <div className="max-w-5xl w-full mx-auto">
        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Name and CTA - First on mobile */}
          <div className="space-y-8 text-center lg:text-left order-1 lg:order-first">
            {/* Logo / Icon */}
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-sky-medium/20 border-2 border-sky-medium/30">
              <span className="text-2xl font-bold text-sky-dark font-mono">{"</>"}</span>
            </div>

            {/* Name and Title */}
            <div className="space-y-3">
              <h1 className="text-4xl md:text-5xl font-bold text-navy tracking-tight text-balance">
                l4na
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground">
                IT Student / Web Developer
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
              <Button
                asChild
                size="lg"
                className="bg-sky-medium hover:bg-sky-dark text-white rounded-xl px-6"
              >
                <a href="#about">About</a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-2 border-sky-medium/50 text-sky-dark hover:bg-sky-light rounded-xl px-6"
              >
                <a href="#projects">Projects</a>
              </Button>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 justify-center lg:justify-start pt-2">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-muted-foreground hover:text-sky-dark transition-colors"
                  aria-label={link.name}
                >
                  <link.icon className="w-5 h-5" />
                  <span className="text-sm">{link.name}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Terminal UI - Second on mobile (after About) */}
          <div className="order-2 lg:order-last w-full">
            <TerminalUI />
          </div>
        </div>
      </div>
    </section>
  )
}
