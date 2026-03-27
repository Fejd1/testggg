"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { MapPin, Phone, Mail, Clock, Send, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

const contactInfo = [
  {
    icon: MapPin,
    title: "Adres",
    value: "ul. Technologiczna 15",
    subvalue: "00-001 Warszawa",
  },
  {
    icon: Phone,
    title: "Telefon",
    value: "+48 123 456 789",
    subvalue: "Pon - Pt: 8:00 - 18:00",
  },
  {
    icon: Mail,
    title: "Email",
    value: "kontakt@smartdom.pl",
    subvalue: "Odpisujemy w 24h",
  },
]

export function ContactSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="contact" className="relative overflow-hidden py-32">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute right-0 top-0 h-[600px] w-[600px] rounded-full bg-primary/5 blur-[150px]" />
        <div className="absolute bottom-0 left-0 h-[400px] w-[400px] rounded-full bg-blue-500/5 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 lg:px-8" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-20 max-w-3xl text-center"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-sm font-medium text-primary">
            Kontakt
          </div>
          <h2 className="mb-6 text-balance text-4xl font-bold tracking-tight sm:text-5xl">
            Porozmawiajmy o{" "}
            <span className="bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">
              Twoim projekcie
            </span>
          </h2>
          <p className="text-pretty text-lg text-muted-foreground">
            Masz pytania lub chcesz otrzymać bezpłatną wycenę? Skontaktuj się z nami
            - odpowiemy w ciągu 24 godzin.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-5 lg:gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <div className="space-y-6">
              {contactInfo.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                  className="group flex gap-5 rounded-2xl border border-border/50 bg-card/50 p-5 backdrop-blur-sm transition-all duration-300 hover:border-primary/30 hover:bg-card"
                >
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 text-primary ring-1 ring-primary/20 transition-all duration-300 group-hover:ring-primary/40">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{item.title}</p>
                    <p className="text-lg font-semibold">{item.value}</p>
                    <p className="text-sm text-muted-foreground">{item.subvalue}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.6 }}
              className="mt-8 rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/10 to-primary/5 p-6"
            >
              <h3 className="mb-2 font-semibold">Wolisz porozmawiać?</h3>
              <p className="mb-4 text-sm text-muted-foreground">
                Zadzwoń do nas lub umów bezpłatną konsultację online.
              </p>
              <Button variant="outline" className="group gap-2 border-primary/30 hover:bg-primary hover:text-primary-foreground">
                Umów rozmowę
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-3"
          >
            <div className="overflow-hidden rounded-3xl border border-border/50 bg-card/50 p-8 backdrop-blur-sm sm:p-10">
              <div className="mb-8">
                <h3 className="mb-2 text-2xl font-bold">Wyślij wiadomość</h3>
                <p className="text-muted-foreground">
                  Wypełnij formularz, a my skontaktujemy się z Tobą najszybciej jak to możliwe.
                </p>
              </div>

              <form className="space-y-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium">
                      Imię i nazwisko
                    </label>
                    <Input
                      id="name"
                      placeholder="Jan Kowalski"
                      className="h-12 rounded-xl border-border/50 bg-background/50 transition-all focus:border-primary/50 focus:ring-primary/20"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="phone" className="text-sm font-medium">
                      Telefon
                    </label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+48 123 456 789"
                      className="h-12 rounded-xl border-border/50 bg-background/50 transition-all focus:border-primary/50 focus:ring-primary/20"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium">
                    Email
                  </label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="jan@example.com"
                    className="h-12 rounded-xl border-border/50 bg-background/50 transition-all focus:border-primary/50 focus:ring-primary/20"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium">
                    Wiadomość
                  </label>
                  <Textarea
                    id="message"
                    placeholder="Opisz swój projekt lub zadaj pytanie..."
                    rows={5}
                    className="resize-none rounded-xl border-border/50 bg-background/50 transition-all focus:border-primary/50 focus:ring-primary/20"
                  />
                </div>
                <Button
                  type="submit"
                  size="lg"
                  className="group w-full gap-2 bg-gradient-to-r from-primary to-blue-500 text-base font-semibold shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30 sm:w-auto"
                >
                  Wyślij wiadomość
                  <Send className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
