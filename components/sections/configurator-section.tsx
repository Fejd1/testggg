"use client"

import { useRef } from "react"
import Link from "next/link"
import { motion, useInView } from "framer-motion"
import { ArrowUpRight, Sparkles, Settings, Calculator, FileText, MousePointerClick } from "lucide-react"
import { Button } from "@/components/ui/button"

const steps = [
  {
    icon: MousePointerClick,
    number: "01",
    title: "Wybierz pomieszczenia",
    description: "Zaznacz które pokoje chcesz zautomatyzować.",
  },
  {
    icon: Settings,
    number: "02",
    title: "Dobierz funkcje",
    description: "Oświetlenie, ogrzewanie, rolety, bezpieczeństwo.",
  },
  {
    icon: Calculator,
    number: "03",
    title: "Zobacz wycenę",
    description: "Natychmiastowa kalkulacja kosztów instalacji.",
  },
  {
    icon: FileText,
    number: "04",
    title: "Zamów projekt",
    description: "Wyślij konfigurację i umów montaż.",
  },
]

export function ConfiguratorSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section className="relative overflow-hidden py-32">
      {/* Animated background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />
        <div className="absolute left-1/4 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[150px]" />
        <div className="absolute right-1/4 top-1/2 h-[400px] w-[400px] -translate-y-1/2 translate-x-1/2 rounded-full bg-blue-500/10 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 lg:px-8" ref={ref}>
        {/* Main card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-[2.5rem] border border-border/50 bg-gradient-to-br from-card via-card to-card/80 p-8 shadow-2xl shadow-primary/5 backdrop-blur-xl sm:p-12 lg:p-16"
        >
          {/* Inner glow */}
          <div className="pointer-events-none absolute -right-32 -top-32 h-64 w-64 rounded-full bg-primary/20 blur-[100px]" />
          <div className="pointer-events-none absolute -bottom-32 -left-32 h-64 w-64 rounded-full bg-blue-500/20 blur-[100px]" />

          <div className="relative z-10 grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            {/* Left - Content */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm font-medium text-primary"
              >
                <Sparkles className="h-4 w-4" />
                Konfigurator online
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="mb-6 text-balance text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl"
              >
                Zaprojektuj swój{" "}
                <span className="bg-gradient-to-r from-primary via-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  Smart Home
                </span>{" "}
                w kilka minut
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="mb-10 text-pretty text-lg text-muted-foreground"
              >
                Skorzystaj z naszego interaktywnego konfiguratora. Wybierz pomieszczenia,
                funkcje i urządzenia, a my przygotujemy szczegółową wycenę projektu.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="flex flex-col gap-4 sm:flex-row"
              >
                <Button
                  size="lg"
                  className="group relative overflow-hidden bg-gradient-to-r from-primary to-blue-500 px-8 text-base font-semibold shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30"
                  asChild
                >
                  <Link href="/konfigurator">
                    <span className="relative z-10 flex items-center gap-2">
                      Otwórz konfigurator
                      <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                </Button>
                <p className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span className="flex h-2 w-2 rounded-full bg-emerald-500" />
                  Bezpłatna wycena w 5 minut
                </p>
              </motion.div>
            </div>

            {/* Right - Steps */}
            <div className="grid gap-4 sm:grid-cols-2">
              {steps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                  className="group relative overflow-hidden rounded-2xl border border-border/50 bg-background/50 p-5 backdrop-blur-sm transition-all duration-300 hover:border-primary/30 hover:bg-background/80"
                >
                  {/* Step number */}
                  <span className="absolute -right-2 -top-2 text-6xl font-bold text-muted/20">
                    {step.number}
                  </span>

                  <div className="relative z-10">
                    <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                      <step.icon className="h-5 w-5" />
                    </div>
                    <h3 className="mb-1 font-semibold">{step.title}</h3>
                    <p className="text-sm text-muted-foreground">{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
