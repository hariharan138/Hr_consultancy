import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Briefcase, Calculator, Building2, GraduationCap, ArrowRight } from "lucide-react"
import Link from "next/link"

const services = [
  {
    icon: Users,
    title: "Talent Acquisition & Recruitment",
    description: "End-to-end recruitment solutions to find the perfect candidates for your organization. From sourcing to onboarding, we handle it all.",
    color: "bg-primary",
  },
  {
    icon: Briefcase,
    title: "Manpower Supply (IT & Non-IT)",
    description: "Flexible staffing solutions for both technical and non-technical roles. Contract, permanent, or project-based hiring tailored to your needs.",
    color: "bg-secondary",
  },
  {
    icon: Calculator,
    title: "Payroll & Compliance",
    description: "Accurate payroll processing, tax compliance, and statutory management. Stay compliant with labor laws while we handle the paperwork.",
    color: "bg-accent",
  },
  {
    icon: Building2,
    title: "HR Outsourcing",
    description: "Comprehensive HR management services that let you focus on your core business. From policy creation to employee relations.",
    color: "bg-primary",
  },
  {
    icon: GraduationCap,
    title: "Training & Development",
    description: "Custom training programs to upskill your workforce. Leadership development, soft skills, and technical training solutions.",
    color: "bg-secondary",
  },
]

export function Services() {
  return (
    <section id="services" className="py-20 lg:py-28 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-sm font-semibold text-secondary uppercase tracking-wider mb-4">
            Our Services
          </span>
          <h2 
            className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Comprehensive HR Solutions for Every Business Need
          </h2>
          <p className="text-muted-foreground">
            From talent acquisition to compliance management, we offer a full suite of HR services 
            designed to help your business thrive.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Card 
              key={service.title} 
              className={`group hover:shadow-lg transition-all duration-300 border-0 bg-card ${index === 0 ? 'lg:col-span-1' : ''}`}
            >
              <CardHeader>
                <div className={`flex h-14 w-14 items-center justify-center rounded-xl ${service.color} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon className="h-7 w-7 text-white" />
                </div>
                <CardTitle 
                  className="text-xl text-foreground"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {service.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-muted-foreground leading-relaxed mb-4">
                  {service.description}
                </CardDescription>
                <Link 
                  href="#contact" 
                  className="inline-flex items-center gap-1 text-sm font-medium text-secondary hover:text-secondary/80 transition-colors group/link"
                >
                  Learn More 
                  <ArrowRight className="h-4 w-4 group-hover/link:translate-x-1 transition-transform" />
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
