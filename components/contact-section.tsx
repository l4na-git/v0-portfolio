import { Github, Twitter, FileText, Mail } from "lucide-react"

const contactLinks = [
  { name: "GitHub", href: "https://github.com", icon: Github },
  { name: "X", href: "https://x.com", icon: Twitter },
  { name: "note", href: "https://note.com", icon: FileText },
  { name: "Email", href: "mailto:hello@example.com", icon: Mail },
]

export function ContactSection() {
  return (
    <section id="contact" className="py-20 px-4 md:px-8 lg:px-12">
      <div className="max-w-3xl mx-auto text-center">
        <div className="mb-6">
          <p className="text-xs font-medium text-sky-dark uppercase tracking-widest mb-2">Contact</p>
          <h2 className="text-2xl md:text-3xl font-bold text-navy">
            お問い合わせ
          </h2>
        </div>
        <p className="text-muted-foreground mb-8">
          お気軽にご連絡ください
        </p>

        <div className="flex justify-center gap-4 flex-wrap">
          {contactLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-3 bg-card rounded-xl border border-border shadow-sm hover:border-sky-medium/50 hover:bg-sky-light/30 transition-colors"
            >
              <link.icon className="w-5 h-5 text-sky-dark" />
              <span className="text-sm font-medium text-navy">{link.name}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
