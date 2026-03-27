"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import {
  Lightbulb,
  Thermometer,
  ShieldCheck,
  Blinds,
  Smartphone,
  Wifi,
} from "lucide-react"

const services = [
  {
    icon: Lightbulb,
    title: "Inteligentne oświetlenie",
    description:
      "Automatyczne sterowanie światłem, scenariusze oświetleniowe i integracja z asystentami głosowymi.",
    gradient: "from-amber-500/20 via-orange-500/10 to-transparent",
    iconColor: "text-amber-500",
    size: "lg:col-span-2",
  },
  {
    icon: Thermometer,
    title: "Sterowanie ogrzewaniem",
    description:
      "Inteligentne termostaty, automatyczna regulacja temperatury i oszczędność energii do 30%.",
    gradient: "from-red-500/20 via-rose-500/10 to-transparent",
    iconColor: "text-red-500",
    size: "",
  },
  {
    icon: ShieldCheck,
    title: "Systemy bezpieczeństwa",
    description:
      "Monitoring wideo, czujniki ruchu, alarmy i powiadomienia na telefon w czasie rzeczywistym.",
    gradient: "from-emerald-500/20 via-green-500/10 to-transparent",
    iconColor: "text-emerald-500",
    size: "",
  },
  {
    icon: Blinds,
    title: "Automatyka rolet",
    description:
      "Sterowanie roletami i zasłonami, harmonogramy czasowe i integracja z systemem pogodowym.",
    gradient: "from-sky-500/20 via-blue-500/10 to-transparent",
    iconColor: "text-sky-500",
    size: "",
  },
  {
    icon: Smartphone,
    title: "Centralne sterowanie",
    description:
      "Jedna aplikacja do zarządzania całym domem - z telefonu, tabletu lub panelu ściennego.",
    gradient: "from-violet-500/20 via-purple-500/10 to-transparent",
    iconColor: "text-violet-500",
    size: "",
  },
  {
    icon: Wifi,
    title: "Integracja systemów",
    description:
      "Łączymy różne urządzenia i protokoły w jeden spójny system Smart Home.",
    gradient: "from-primary/20 via-primary/10 to-transparent",
    iconColor: "text-primary",
    size: "lg:col-span-2",
  },
]

export function ServicesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="services" className="relative -mt-16 overflow-hidden pt-40 pb-32">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-muted/35 to-background" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-background/80 via-background/35 to-transparent" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-primary/5 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-20 max-w-3xl text-center"
          ref={ref}
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-sm font-medium text-primary backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary"></span>
            </span>
            Nasze usługi
          </div>
          <h2 className="mb-6 text-balance text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Kompleksowe rozwiązania{" "}
            <span className="bg-gradient-to-r from-primary via-blue-400 to-primary bg-clip-text text-transparent">
              Smart Home
            </span>
          </h2>
          <p className="text-pretty text-lg text-muted-foreground sm:text-xl">
            Oferujemy pełen zakres usług związanych z automatyką domową - od projektu,
            przez montaż, po serwis i wsparcie techniczne.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`group relative overflow-hidden rounded-3xl border border-border/50 bg-card/50 p-6 backdrop-blur-sm transition-all duration-500 hover:border-primary/30 hover:shadow-2xl hover:shadow-primary/10 sm:p-8 ${service.size}`}
            >
              {/* Gradient background */}
              <div
                className={`pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full bg-gradient-radial ${service.gradient} opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100`}
              />

              {/* Content */}
              <div className="relative z-10">
                <div
                  className={`mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-muted to-muted/50 ${service.iconColor} ring-1 ring-border/50 transition-all duration-300 group-hover:scale-110 group-hover:ring-primary/30`}
                >
                  <service.icon className="h-7 w-7" />
                </div>
                <h3 className="mb-3 text-xl font-semibold tracking-tight">{service.title}</h3>
                <p className="text-muted-foreground">{service.description}</p>
              </div>

              {/* Hover line */}
              <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-primary to-blue-400 transition-all duration-500 group-hover:w-full" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
