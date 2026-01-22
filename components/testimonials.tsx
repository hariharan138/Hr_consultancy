import { Card, CardContent } from "@/components/ui/card"
import { Quote } from "lucide-react"

const testimonials = [
  {
    content: "Nextstephr transformed our hiring process. We reduced our time-to-hire by 50% and found exceptional candidates who fit our culture perfectly.",
    author: "Priya Sharma",
    role: "HR Director",
    company: "TechCorp India",
  },
  {
    content: "Their payroll and compliance services have been a game-changer for our growing startup. We can now focus on our core business without worrying about HR complexities.",
    author: "Rajesh Kumar",
    role: "Founder & CEO",
    company: "InnovateTech Solutions",
  },
  {
    content: "The team at Nextstephr truly understands the healthcare industry. They've helped us staff multiple departments with qualified professionals.",
    author: "Dr. Ananya Patel",
    role: "Hospital Administrator",
    company: "MedCare Hospitals",
  },
]

const logos = [
  "TechCorp",
  "InnovateTech",
  "MedCare",
  "LogiPro",
  "RetailMax",
  "BuildRight",
]

export function Testimonials() {
  return (
    <section className="py-20 lg:py-28 bg-background">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-sm font-semibold text-secondary uppercase tracking-wider mb-4">
            Testimonials
          </span>
          <h2
            className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            What Our Clients Say
          </h2>
          <p className="text-muted-foreground">
            Don&apos;t just take our word for it. Here&apos;s what business leaders have to say
            about their experience with Nextstephr HR.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.author} className="bg-card border-0 shadow-md hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <Quote className="h-10 w-10 text-secondary/30 mb-4" />
                <p className="text-foreground mb-6 leading-relaxed">
                  &ldquo;{testimonial.content}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground font-semibold">
                    {testimonial.author.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground" style={{ fontFamily: 'var(--font-heading)' }}>
                      {testimonial.author}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.role}, {testimonial.company}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Client logos */}
        <div className="border-t border-border pt-12">
          <p className="text-center text-sm text-muted-foreground mb-8">Trusted by leading companies across India</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
            {logos.map((logo) => (
              <div
                key={logo}
                className="text-xl font-bold text-muted-foreground/50 hover:text-muted-foreground transition-colors"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {logo}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
