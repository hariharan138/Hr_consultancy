"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, CheckCircle } from "lucide-react"

const features = [
  "Recruitment",
  "Staffing",
  "Payroll",
  "Compliance"
]

export function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById("contact")
    if (element) {
      const headerOffset = 80
      const elementPosition = element.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      })
    }
  }

  return (
    <section id="hero" className="relative overflow-hidden bg-primary pt-32 pb-20 lg:pt-40 lg:pb-32">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-secondary rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />
      </div>
      
      <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full bg-secondary/20 px-4 py-1.5 text-sm text-secondary mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary" />
              </span>
              Trusted by 500+ Companies
            </div>
            
            <h1 
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight text-balance"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Smart HR Solutions for{" "}
              <span className="text-secondary">Growing Businesses</span>
            </h1>
            
            <div className="flex flex-wrap justify-center lg:justify-start gap-3 mt-6">
              {features.map((feature) => (
                <div key={feature} className="flex items-center gap-1.5 text-primary-foreground/80">
                  <CheckCircle className="h-4 w-4 text-secondary" />
                  <span className="text-sm">{feature}</span>
                </div>
              ))}
            </div>
            
            <p className="mt-6 text-lg text-primary-foreground/80 max-w-xl mx-auto lg:mx-0">
              Partner with India&apos;s leading HR consultancy for end-to-end talent solutions. 
              From recruitment to compliance, we&apos;ve got your people needs covered.
            </p>
            
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button 
                size="lg" 
                className="bg-accent hover:bg-accent/90 text-accent-foreground gap-2"
                onClick={scrollToContact}
              >
                Hire Talent
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 bg-transparent"
                onClick={scrollToContact}
              >
                Get Consultation
              </Button>
            </div>
            
            <div className="mt-10 flex items-center justify-center lg:justify-start gap-8">
              <div>
                <p className="text-3xl font-bold text-primary-foreground" style={{ fontFamily: 'var(--font-heading)' }}>15+</p>
                <p className="text-sm text-primary-foreground/60">Years Experience</p>
              </div>
              <div className="h-12 w-px bg-primary-foreground/20" />
              <div>
                <p className="text-3xl font-bold text-primary-foreground" style={{ fontFamily: 'var(--font-heading)' }}>10K+</p>
                <p className="text-sm text-primary-foreground/60">Placements</p>
              </div>
              <div className="h-12 w-px bg-primary-foreground/20" />
              <div>
                <p className="text-3xl font-bold text-primary-foreground" style={{ fontFamily: 'var(--font-heading)' }}>98%</p>
                <p className="text-sm text-primary-foreground/60">Client Retention</p>
              </div>
            </div>
          </div>
          
          <div className="relative hidden lg:block">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Diverse team of professionals in a business meeting"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
            </div>
            
            {/* Floating card */}
            <div className="absolute -bottom-6 -left-6 bg-card rounded-xl p-4 shadow-lg">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-xs font-medium text-secondary-foreground">A</div>
                  <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-xs font-medium text-accent-foreground">B</div>
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-xs font-medium text-primary-foreground">C</div>
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">250+ Hired</p>
                  <p className="text-xs text-muted-foreground">This month</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
