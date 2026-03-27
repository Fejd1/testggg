"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { CheckCircle2, Award, Users, Clock, Zap } from "lucide-react"

const features = [
  "Certyfikowani instalatorzy z wieloletnim doświadczeniem",
  "Gwarancja na wykonane prace i użyte materiały",
  "Indywidualne podejście do każdego projektu",
  "Szkolenie z obsługi zainstalowanego systemu",
  "Serwis pogwarancyjny i wsparcie 24/7",
]

const stats = [
  { value: "500+", label: "Projektów", icon: Zap },
  { value: "8", label: "Lat doświadczenia", icon: Clock },
  { value: "15", label: "Ekspertów", icon: Users },
  { value: "100%", label: "Zadowolonych", icon: Award },
]

export function AboutSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="about" className="relative overflow-hidden py-32">
      {/* Background elements */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-64 top-1/2 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-primary/5 blur-[150px]" />
        <div className="absolute -right-64 bottom-0 h-[400px] w-[400px] rounded-full bg-blue-500/5 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-24" ref={ref}>
          {/* Left column - Stats cards */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group relative overflow-hidden rounded-3xl border border-border/50 bg-gradient-to-br from-card to-card/50 p-6 backdrop-blur-sm transition-all duration-300 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5"
                >
                  <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-primary/5 blur-2xl transition-all duration-300 group-hover:bg-primary/10" />
                  <stat.icon className="mb-4 h-8 w-8 text-primary" />
                  <div className="relative">
                    <p className="text-4xl font-bold tracking-tight text-foreground">{stat.value}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Decorative element */}
            <div className="absolute -bottom-8 -right-8 -z-10 h-64 w-64 rounded-full border border-primary/10" />
            <div className="absolute -bottom-4 -right-4 -z-10 h-48 w-48 rounded-full border border-primary/20" />
          </motion.div>

          {/* Right column - Text content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-sm font-medium text-primary">
              O nas
            </div>
            <h2 className="mb-6 text-balance text-4xl font-bold tracking-tight sm:text-5xl">
              Tworzymy inteligentne domy{" "}
              <span className="bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">
                od 2016 roku
              </span>
            </h2>
            <p className="mb-10 text-pretty text-lg text-muted-foreground">
              SmartDom to zespół pasjonatów nowoczesnych technologii. Specjalizujemy się
              w projektowaniu i montażu systemów automatyki domowej, które czynią codzienne
              życie wygodniejszym, bezpieczniejszym i bardziej ekonomicznym.
            </p>

            {/* Features list */}
            <ul className="space-y-4">
              {features.map((feature, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                  </div>
                  <span className="text-foreground/80">{feature}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
