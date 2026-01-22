import { Monitor, Factory, Stethoscope, ShoppingBag, Truck, Rocket } from "lucide-react"

const industries = [
  {
    icon: Monitor,
    name: "IT & Software",
    description: "From startups to tech giants, we source skilled developers, engineers, and IT professionals.",
  },
  {
    icon: Factory,
    name: "Manufacturing",
    description: "Experienced workforce for production, quality control, and operations management.",
  },
  {
    icon: Stethoscope,
    name: "Healthcare",
    description: "Medical professionals, administrators, and support staff for hospitals and clinics.",
  },
  {
    icon: ShoppingBag,
    name: "Retail",
    description: "Sales associates, managers, and supply chain experts for retail businesses.",
  },
  {
    icon: Truck,
    name: "Logistics",
    description: "Warehouse staff, drivers, and supply chain managers for logistics operations.",
  },
  {
    icon: Rocket,
    name: "Startups & MSMEs",
    description: "Flexible hiring solutions tailored for growing businesses and entrepreneurs.",
  },
]

export function Industries() {
  return (
    <section id="industries" className="py-20 lg:py-28 bg-primary">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-sm font-semibold text-secondary uppercase tracking-wider mb-4">
            Industries We Serve
          </span>
          <h2 
            className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4 text-balance"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Expertise Across Multiple Sectors
          </h2>
          <p className="text-primary-foreground/70">
            Our deep industry knowledge enables us to understand the unique hiring challenges 
            and talent requirements of diverse business sectors.
          </p>
        </div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((industry) => (
            <div 
              key={industry.name}
              className="group bg-primary-foreground/5 backdrop-blur-sm border border-primary-foreground/10 rounded-2xl p-6 hover:bg-primary-foreground/10 transition-all duration-300"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-secondary mb-4 group-hover:scale-110 transition-transform duration-300">
                <industry.icon className="h-7 w-7 text-secondary-foreground" />
              </div>
              <h3 
                className="text-xl font-semibold text-primary-foreground mb-2"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {industry.name}
              </h3>
              <p className="text-sm text-primary-foreground/70 leading-relaxed">
                {industry.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
