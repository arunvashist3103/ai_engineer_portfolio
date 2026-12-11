import { ArrowUpRight, Clock, Github, Linkedin, Mail, Video } from "lucide-react"
import { siteConfig } from "@/lib/site-config"

const contactLinks = [
  { label: "Email", value: siteConfig.email, href: `mailto:${siteConfig.email}`, icon: Mail },
  { label: "GitHub", value: siteConfig.social.github.replace("https://", ""), href: siteConfig.social.github, icon: Github },
  {
    label: "LinkedIn",
    value: siteConfig.social.linkedin.replace("https://", ""),
    href: siteConfig.social.linkedin,
    icon: Linkedin,
  },
]

const sampleDays = [
  { day: "Mon", slots: ["09:00", "14:30"] },
  { day: "Tue", slots: ["10:00", "16:00"] },
  { day: "Wed", slots: ["11:30"] },
  { day: "Thu", slots: ["09:30", "15:00"] },
]

export function BookingSection() {
  return (
    <section id="book" className="px-4 pb-20 pt-4 sm:px-6 sm:pb-28">
      <div className="mx-auto grid max-w-6xl gap-10 rounded-2xl border border-border bg-card p-6 sm:p-10 lg:grid-cols-2 lg:gap-14">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-4">
            <p className="font-mono text-xs uppercase tracking-widest text-primary">Start a Conversation</p>
            <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
              Have an AI workflow bottleneck or an upcoming product launch?
            </h2>
            <p className="text-pretty leading-relaxed text-muted-foreground">
              Book a 15-minute technical discovery call to discuss your architecture, timeline, and scope. No sales
              fluff—just direct engineering feedback.
            </p>
          </div>

          <ul className="flex flex-col gap-2">
            {contactLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={link.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                  className="group flex items-center gap-4 rounded-lg border border-border bg-background/40 px-4 py-3 transition-colors hover:border-primary/40"
                >
                  <link.icon className="h-4 w-4 text-primary" aria-hidden="true" />
                  <span className="text-sm font-medium">{link.label}</span>
                  <span className="ml-auto truncate font-mono text-xs text-muted-foreground">{link.value}</span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary"
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Replace this card with a Cal.com or Calendly inline embed pointed at siteConfig.bookingUrl */}
        <div className="flex flex-col overflow-hidden rounded-xl border border-border bg-background">
          <div className="flex flex-col gap-2 border-b border-border p-5">
            <p className="text-sm font-medium">15-Min Technical Discovery</p>
            <div className="flex flex-wrap gap-4 font-mono text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                15 min
              </span>
              <span className="flex items-center gap-1.5">
                <Video className="h-3.5 w-3.5" aria-hidden="true" />
                Google Meet
              </span>
            </div>
          </div>

          <div className="grid flex-1 grid-cols-2 gap-3 p-5 sm:grid-cols-4">
            {sampleDays.map((d) => (
              <div key={d.day} className="flex flex-col gap-2">
                <span className="text-center font-mono text-xs text-muted-foreground">{d.day}</span>
                {d.slots.map((slot) => (
                  <a
                    key={slot}
                    href={siteConfig.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-md border border-border px-2 py-2 text-center font-mono text-xs transition-colors hover:border-primary hover:bg-primary/10 hover:text-primary"
                    aria-label={`Book ${d.day} at ${slot}`}
                  >
                    {slot}
                  </a>
                ))}
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-3 border-t border-border p-5">
            <a
              href={siteConfig.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-4 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Book a 15-Min Call
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <p className="text-center font-mono text-[11px] text-muted-foreground">Cal.com / Calendly embed slot</p>
          </div>
        </div>
      </div>
    </section>
  )
}
