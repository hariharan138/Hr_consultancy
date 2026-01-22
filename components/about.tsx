import { Target, Eye, Award, Building } from "lucide-react"

const stats = [
  { icon: Award, label: "Years of Excellence", value: "15+" },
  { icon: Building, label: "Industries Served", value: "20+" },
]

export function About() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-background">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Team collaboration in modern office"
                className="w-full h-auto object-cover rounded-2xl"
              />
            </div>

            {/* Stats overlay */}
            <div className="absolute -bottom-6 left-6 right-6 bg-card rounded-xl p-6 shadow-lg grid grid-cols-2 gap-6">
              {stats.map((stat) => (
                <div key={stat.label} className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary/10">
                    <stat.icon className="h-6 w-6 text-secondary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground" style={{ fontFamily: 'var(--font-heading)' }}>{stat.value}</p>
                    <p className="text-xs text-muted-foreground">{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:pl-8">
            <span className="inline-block text-sm font-semibold text-secondary uppercase tracking-wider mb-4">
              About Us
            </span>
            <h2
              className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-balance"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Your Trusted Partner in Human Resource Solutions
            </h2>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Nextstephr HR is a leading HR consultancy firm dedicated to helping businesses build
              high-performing teams. With over 15 years of experience, we&apos;ve partnered with startups,
              SMEs, and large enterprises across India and globally to deliver comprehensive HR solutions.
            </p>

            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary">
                  <Target className="h-6 w-6 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1" style={{ fontFamily: 'var(--font-heading)' }}>Our Mission</h3>
                  <p className="text-sm text-muted-foreground">
                    To empower organizations with the right talent and HR strategies that drive growth,
                    innovation, and sustainable success.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-secondary">
                  <Eye className="h-6 w-6 text-secondary-foreground" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1" style={{ fontFamily: 'var(--font-heading)' }}>Our Vision</h3>
                  <p className="text-sm text-muted-foreground">
                    To be the most trusted HR partner for businesses worldwide, known for excellence,
                    integrity, and transformative people solutions.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
