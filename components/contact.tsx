"use client"

import React from "react"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import { Phone, Mail, MapPin, Clock, Send, Upload, CheckCircle } from "lucide-react"

const contactInfo = [
  {
    icon: Phone,
    title: "Phone",
    content: "+91 98765 43210",
    subContent: "+91 11 2345 6789",
    href: "tel:+919876543210",
    subHref: "tel:+911123456789",
  },
  {
    icon: Mail,
    title: "Email",
    content: "hello@Nextstephr.in",
    subContent: "careers@Nextstephr.in",
    href: "mailto:hello@Nextstephr.in",
    subHref: "mailto:careers@Nextstephr.in",
  },
  {
    icon: MapPin,
    title: "Office",
    content: "123 Business Tower, Sector 44",
    subContent: "Gurugram, Haryana 122003",
    href: "https://maps.google.com/?q=Sector+44+Gurugram+Haryana",
    subHref: null,
  },
  {
    icon: Clock,
    title: "Business Hours",
    content: "Mon - Fri: 9:00 AM - 6:00 PM",
    subContent: "Sat: 10:00 AM - 2:00 PM",
    href: null,
    subHref: null,
  },
]

export function Contact() {
  const [formType, setFormType] = useState<"employer" | "jobseeker">("employer")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [fileName, setFileName] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleEmployerSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500))
    setIsSubmitting(false)
    setIsSubmitted(true)
    setTimeout(() => setIsSubmitted(false), 3000)
      ; (e.target as HTMLFormElement).reset()
  }

  const handleJobSeekerSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500))
    setIsSubmitting(false)
    setIsSubmitted(true)
    setFileName(null)
    setTimeout(() => setIsSubmitted(false), 3000)
      ; (e.target as HTMLFormElement).reset()
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setFileName(file.name)
    }
  }

  const handleFileDropZoneClick = () => {
    fileInputRef.current?.click()
  }

  return (
    <section id="contact" className="py-20 lg:py-28 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-sm font-semibold text-secondary uppercase tracking-wider mb-4">
            Contact Us
          </span>
          <h2
            className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Let&apos;s Start a Conversation
          </h2>
          <p className="text-muted-foreground">
            Whether you&apos;re looking to hire talent or find your dream job, we&apos;re here to help.
            Reach out to us and let&apos;s discuss how we can work together.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-6">
            {contactInfo.map((info) => (
              <div key={info.title} className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-secondary/10">
                  <info.icon className="h-5 w-5 text-secondary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground" style={{ fontFamily: 'var(--font-heading)' }}>
                    {info.title}
                  </h3>
                  {info.href ? (
                    <a
                      href={info.href}
                      target={info.href.startsWith("http") ? "_blank" : undefined}
                      rel={info.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="text-sm text-muted-foreground hover:text-secondary transition-colors block"
                    >
                      {info.content}
                    </a>
                  ) : (
                    <p className="text-sm text-muted-foreground">{info.content}</p>
                  )}
                  {info.subHref ? (
                    <a
                      href={info.subHref}
                      className="text-sm text-muted-foreground hover:text-secondary transition-colors block"
                    >
                      {info.subContent}
                    </a>
                  ) : (
                    <p className="text-sm text-muted-foreground">{info.subContent}</p>
                  )}
                </div>
              </div>
            ))}

            {/* Map placeholder */}
            <div className="rounded-xl overflow-hidden h-48 bg-muted mt-8">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3507.9914044128773!2d77.03364747636907!3d28.45037179296437!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d18e901a92a23%3A0xa7e22b4a8f3dd9cb!2sSector%2044%2C%20Gurugram%2C%20Haryana!5e0!3m2!1sen!2sin!4v1704099087147!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Office Location"
              />
            </div>
          </div>

          {/* Contact Form */}
          <Card className="lg:col-span-2 border-0 shadow-lg">
            <CardContent className="p-6 md:p-8">
              {/* Form Type Toggle */}
              <div className="flex gap-2 mb-8">
                <Button
                  variant={formType === "employer" ? "default" : "outline"}
                  onClick={() => setFormType("employer")}
                  className={formType === "employer" ? "bg-primary" : ""}
                >
                  I&apos;m an Employer
                </Button>
                <Button
                  variant={formType === "jobseeker" ? "default" : "outline"}
                  onClick={() => setFormType("jobseeker")}
                  className={formType === "jobseeker" ? "bg-primary" : ""}
                >
                  I&apos;m a Job Seeker
                </Button>
              </div>

              {isSubmitted ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-secondary/10 mb-4">
                    <CheckCircle className="h-8 w-8 text-secondary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
                    Thank You!
                  </h3>
                  <p className="text-muted-foreground">
                    {formType === "employer"
                      ? "Your inquiry has been submitted. Our team will contact you within 24 hours."
                      : "Your application has been submitted. We'll review it and get back to you soon."}
                  </p>
                </div>
              ) : formType === "employer" ? (
                <form className="space-y-6" onSubmit={handleEmployerSubmit}>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <Input id="name" placeholder="John Doe" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="company">Company Name</Label>
                      <Input id="company" placeholder="Your Company" />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input id="email" type="email" placeholder="john@company.com" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input id="phone" type="tel" placeholder="+91 98765 43210" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="service">Service Required</Label>
                    <select
                      id="service"
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <option value="">Select a service</option>
                      <option value="recruitment">Talent Acquisition & Recruitment</option>
                      <option value="staffing">Manpower Supply</option>
                      <option value="payroll">Payroll & Compliance</option>
                      <option value="outsourcing">HR Outsourcing</option>
                      <option value="training">Training & Development</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="message">Tell us about your requirements</Label>
                    <Textarea
                      id="message"
                      placeholder="Describe your hiring needs, number of positions, timeline, etc."
                      rows={4}
                    />
                  </div>
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-accent hover:bg-accent/90 text-accent-foreground gap-2"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <span className="h-4 w-4 border-2 border-accent-foreground/30 border-t-accent-foreground rounded-full animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        Submit Inquiry
                      </>
                    )}
                  </Button>
                </form>
              ) : (
                <form className="space-y-6" onSubmit={handleJobSeekerSubmit}>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="js-name">Full Name</Label>
                      <Input id="js-name" placeholder="Your Full Name" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="js-email">Email Address</Label>
                      <Input id="js-email" type="email" placeholder="your.email@example.com" />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="js-phone">Phone Number</Label>
                      <Input id="js-phone" type="tel" placeholder="+91 98765 43210" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="js-experience">Years of Experience</Label>
                      <Input id="js-experience" type="number" placeholder="5" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="js-domain">Preferred Industry</Label>
                    <select
                      id="js-domain"
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <option value="">Select preferred industry</option>
                      <option value="it">IT & Software</option>
                      <option value="manufacturing">Manufacturing</option>
                      <option value="healthcare">Healthcare</option>
                      <option value="retail">Retail</option>
                      <option value="logistics">Logistics</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="resume">Upload Resume</Label>
                    <div
                      className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors cursor-pointer ${fileName ? 'border-secondary bg-secondary/5' : 'border-border hover:border-secondary'
                        }`}
                      onClick={handleFileDropZoneClick}
                      onKeyDown={(e) => e.key === 'Enter' && handleFileDropZoneClick()}
                      role="button"
                      tabIndex={0}
                    >
                      {fileName ? (
                        <>
                          <CheckCircle className="h-8 w-8 text-secondary mx-auto mb-2" />
                          <p className="text-sm font-medium text-foreground">{fileName}</p>
                          <p className="text-xs text-muted-foreground mt-1">Click to change file</p>
                        </>
                      ) : (
                        <>
                          <Upload className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                          <p className="text-sm text-muted-foreground">
                            Drag & drop your resume here, or <span className="text-secondary font-medium">browse</span>
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">PDF, DOC, DOCX (Max 5MB)</p>
                        </>
                      )}
                      <input
                        type="file"
                        id="resume"
                        ref={fileInputRef}
                        className="hidden"
                        accept=".pdf,.doc,.docx"
                        onChange={handleFileChange}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="js-message">Additional Information</Label>
                    <Textarea
                      id="js-message"
                      placeholder="Tell us about your skills, preferred role, and career goals..."
                      rows={3}
                    />
                  </div>
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-accent hover:bg-accent/90 text-accent-foreground gap-2"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <span className="h-4 w-4 border-2 border-accent-foreground/30 border-t-accent-foreground rounded-full animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        Submit Application
                      </>
                    )}
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
