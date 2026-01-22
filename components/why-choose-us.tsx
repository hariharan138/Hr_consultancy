import { Award, Clock, Shield, Settings } from "lucide-react"

const reasons = [
  {
    icon: Award,
    title: "Industry Experts",
    description: "Our team comprises seasoned HR professionals with deep industry knowledge and extensive networks across multiple sectors.",
  },
  {
    icon: Clock,
    title: "Fast Hiring Turnaround",
    description: "Our streamlined processes and vast talent pool enable us to fill positions 40% faster than the industry average.",
  },
  {
    icon: Shield,
    title: "Legal & Compliance Assured",
    description: "Stay worry-free with our expertise in labor laws, statutory compliance, and regulatory requirements across India.",
  },
  {
    icon: Settings,
    title: "Customized HR Solutions",
    description: "We don't believe in one-size-fits-all. Every solution is tailored to match your unique business needs and culture.",
  },
]

export function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="py-20 lg:py-28 bg-background">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block text-sm font-semibold text-secondary uppercase tracking-wider mb-4">
              Why Choose Us
            </span>
            <h2
              className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-balance"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              The Nextstephr Advantage
            </h2>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              We combine technology, expertise, and a people-first approach to deliver HR solutions
              that truly make a difference. Here&apos;s what sets us apart from the rest.
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              {reasons.map((reason) => (
                <div key={reason.title} className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-secondary/10">
                    <reason.icon className="h-6 w-6 text-secondary" />
                  </div>
                  <div>
                    <h3
                      className="font-semibold text-foreground mb-1"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      {reason.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {reason.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-2xl overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
                    alt="Professional woman smiling"
                    className="w-full h-48 object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
                    alt="Professional man in business attire"
                    className="w-full h-64 object-cover"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="rounded-2xl overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
                    alt="Team meeting in progress"
                    className="w-full h-64 object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
                    alt="Business professional working"
                    className="w-full h-48 object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Floating accent */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-accent rounded-2xl p-6 shadow-lg text-center">
              <p className="text-4xl font-bold text-accent-foreground" style={{ fontFamily: 'var(--font-heading)' }}>500+</p>
              <p className="text-sm text-accent-foreground/80">Happy Clients</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
