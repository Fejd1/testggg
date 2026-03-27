"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Particles } from "@/components/ui/particles"
import { PhoneMockups } from "@/components/phone-mockups"
import { useTheme } from "next-themes"
import homeKitIcon from "@/icons/Apple_HomeKit_logo.svg.png"
import homeAssistantIcon from "@/icons/homeassistant.png"
import smartThingsIcon from "@/icons/smartthings-samsung-logo.avif"
import googleHomeIcon from "@/icons/google_home_new_logo_icon_159140.png"

const supportedPlatforms = [
  { name: "HomeKit", icon: homeKitIcon },
  { name: "Home Assistant", icon: homeAssistantIcon },
  { name: "SmartThings", icon: smartThingsIcon },
  { name: "Google Home", icon: googleHomeIcon },
]

export function HeroSection() {
  const { resolvedTheme } = useTheme()
  const [particleColor, setParticleColor] = useState("#ffffff")

  useEffect(() => {
    setParticleColor(resolvedTheme === "dark" ? "#ffffff" : "#3b82f6")
  }, [resolvedTheme])

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background pt-28 md:pt-32"
    >
      {/* Animated particles background */}
      <Particles
        className="absolute inset-0"
        quantity={150}
        staticity={30}
        ease={80}
        size={0.6}
        color={particleColor}
        vx={0}
        vy={0.02}
      />

      {/* Subtle gradient glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute bottom-0 left-1/2 h-[500px] w-[800px] -translate-x-1/2 translate-y-1/2 rounded-full bg-primary/20 blur-[120px]" />
        <div className="absolute right-1/4 top-1/3 h-[300px] w-[400px] rounded-full bg-primary/10 blur-[100px]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent via-background/70 to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(280px,360px)] lg:items-end lg:gap-20">
          <div className="max-w-2xl text-center lg:text-left">
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-border/50 bg-background/50 px-4 py-2 text-sm backdrop-blur-sm lg:justify-start">
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="text-muted-foreground">Inteligentne rozwiązania dla Twojego domu</span>
              <ArrowRight className="h-3 w-3 text-muted-foreground" />
            </div>

            <h1 className="mb-6 text-balance text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
              Twój dom,{" "}
              <span className="bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">
                inteligentniejszy
              </span>{" "}
              niż kiedykolwiek
            </h1>

            <p className="mb-10 max-w-2xl text-pretty text-lg text-muted-foreground sm:text-xl">
              Profesjonalny montaż systemów Smart Home. Automatyzacja oświetlenia,
              ogrzewania, rolet i bezpieczeństwa. Żyj wygodniej z technologią.
            </p>

            <div className="flex flex-col items-center gap-4 sm:flex-row lg:items-start lg:justify-start">
              <Button size="lg" className="min-w-[200px] gap-2" asChild>
                <Link href="#contact">
                  Umów konsultację
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="min-w-[200px] gap-2 border-border/50 bg-background/50 backdrop-blur-sm"
                asChild
              >
                <Link href="/konfigurator">
                  Konfigurator online
                  <Sparkles className="h-4 w-4" />
                </Link>
              </Button>
            </div>

            <div className="mt-8 lg:mt-10">
              <p className="mb-4 text-sm text-muted-foreground">Wspieramy popularne platformy Smart Home</p>
              <div className="flex flex-wrap items-center justify-center gap-2.5 lg:justify-start">
                {supportedPlatforms.map((platform) => (
                  <div key={platform.name} aria-label={platform.name} title={platform.name}>
                    <Image
                      src={platform.icon}
                      alt={platform.name}
                      className="h-9 w-9 rounded-2xl object-contain"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <PhoneMockups className="mx-auto w-full max-w-[320px] lg:justify-self-end lg:mx-0" />
        </div>
      </div>
    </section>
  )
}
