import { ClipboardList, Search, UserCheck, Handshake } from "lucide-react"

const steps = [
  {
    icon: ClipboardList,
    step: "01",
    title: "Requirement Analysis",
    description: "We start by understanding your business, culture, and specific hiring needs to create a tailored recruitment strategy.",
  },
  {
    icon: Search,
    step: "02",
    title: "Talent Screening",
    description: "Our experts source and screen candidates from our vast database and networks to find the best matches.",
  },
  {
    icon: UserCheck,
    step: "03",
    title: "Interview & Selection",
    description: "We coordinate interviews, facilitate assessments, and assist in making informed hiring decisions.",
  },
  {
    icon: Handshake,
    step: "04",
    title: "Onboarding Support",
    description: "We ensure smooth onboarding with documentation, orientation support, and follow-up services.",
  },
]

export function HiringProcess() {
  return (
    <section id="process" className="py-20 lg:py-28 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-sm font-semibold text-secondary uppercase tracking-wider mb-4">
            Our Process
          </span>
          <h2 
            className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Simple & Efficient Hiring Process
          </h2>
          <p className="text-muted-foreground">
            Our streamlined 4-step process ensures you get the right talent quickly and efficiently, 
            with minimum hassle and maximum results.
          </p>
        </div>
        
        <div className="relative">
          {/* Connection line */}
          <div className="hidden lg:block absolute top-24 left-[calc(12.5%+28px)] right-[calc(12.5%+28px)] h-0.5 bg-border" />
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((item, index) => (
              <div key={item.title} className="relative text-center">
                <div className="relative inline-flex">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-card border-4 border-secondary shadow-lg relative z-10">
                    <item.icon className="h-6 w-6 text-secondary" />
                  </div>
                  <span 
                    className="absolute -top-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full bg-accent text-xs font-bold text-accent-foreground"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {item.step}
                  </span>
                </div>
                
                <h3 
                  className="mt-6 text-lg font-semibold text-foreground"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
                
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-7 right-0 translate-x-1/2 text-secondary">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="hidden">
                      <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
