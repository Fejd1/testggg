"use client"

import { useState, useEffect, useRef } from "react"
import { Home, Lightbulb, Thermometer, Shield, ChevronRight, Power, Sun, Moon } from "lucide-react"
import { useTheme } from "next-themes"

interface RoomLight {
  id: string
  name: string
  isOn: boolean
  brightness: number
  color: string
}

interface PhoneMockupProps {
  variant: "left" | "center" | "right"
  className?: string
}

interface PhoneMockupsProps {
  className?: string
}

const glowPresets = [
  { id: "ocean", name: "Ocean", color: "#3b82f6" },
  { id: "violet", name: "Violet", color: "#8b5cf6" },
  { id: "amber", name: "Amber", color: "#f59e0b" },
  { id: "mint", name: "Mint", color: "#14b8a6" },
  { id: "rose", name: "Rose", color: "#f43f5e" },
] as const

function PhoneMockup({ variant, className = "" }: PhoneMockupProps) {
  const [lights, setLights] = useState<RoomLight[]>([
    { id: "living", name: "Salon", isOn: true, brightness: 80, color: "#3b82f6" },
    { id: "bedroom", name: "Sypialnia", isOn: false, brightness: 50, color: "#8b5cf6" },
    { id: "kitchen", name: "Kuchnia", isOn: true, brightness: 100, color: "#f59e0b" },
    { id: "bathroom", name: "Łazienka", isOn: false, brightness: 60, color: "#06b6d4" },
  ])
  const [temperature, setTemperature] = useState(22)
  const [securityArmed, setSecurityArmed] = useState(true)
  const [currentTime, setCurrentTime] = useState(new Date())
  const [selectedGlowColor, setSelectedGlowColor] = useState("#8b5cf6")
  const themeTransitionTimeout = useRef<number | null>(null)
  const { resolvedTheme, setTheme } = useTheme()

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    return () => {
      if (themeTransitionTimeout.current) {
        window.clearTimeout(themeTransitionTimeout.current)
      }
      document.documentElement.classList.remove("theme-switching")
    }
  }, [])

  const toggleLight = (id: string) => {
    setLights(prev => prev.map(light => 
      light.id === id ? { ...light, isOn: !light.isOn } : light
    ))
  }

  const activeScene = resolvedTheme === "dark" ? "night" : "day"

  const handleSceneChange = (sceneId: "day" | "night") => {
    const nextTheme = sceneId === "night" ? "dark" : "light"

    if (resolvedTheme === nextTheme) {
      return
    }

    document.documentElement.classList.add("theme-switching")

    if (themeTransitionTimeout.current) {
      window.clearTimeout(themeTransitionTimeout.current)
    }

    const cleanupTransition = () => {
      document.documentElement.classList.remove("theme-switching")
      themeTransitionTimeout.current = null
    }

    setTheme(nextTheme)
    themeTransitionTimeout.current = window.setTimeout(cleanupTransition, 520)
  }

  // Left phone - Lighting control
  if (variant === "left") {
    return (
      <div className={`relative ${className}`}>
        {/* Glow effect */}
        <div 
          className="absolute -inset-4 rounded-[3rem] opacity-40 blur-2xl transition-all duration-700"
          style={{ backgroundColor: selectedGlowColor }}
        />
        
        {/* Phone frame */}
        <div className="relative h-[500px] w-[240px] overflow-hidden rounded-[2.5rem] border-[8px] border-foreground/10 bg-background/95 shadow-2xl backdrop-blur-xl">
          {/* Dynamic island */}
          <div className="absolute left-1/2 top-3 z-20 h-6 w-24 -translate-x-1/2 rounded-full bg-foreground/90" />
          
          {/* Screen content */}
          <div className="relative h-full overflow-hidden bg-gradient-to-b from-background to-muted/30 px-4 pb-6 pt-12">
            {/* Status bar */}
            <div className="mb-4 flex items-center justify-between text-xs text-muted-foreground">
              <span>{currentTime.toLocaleTimeString("pl-PL", { hour: "2-digit", minute: "2-digit" })}</span>
              <div className="flex items-center gap-1">
                <div className="h-2 w-4 rounded-sm border border-muted-foreground">
                  <div className="h-full w-3/4 rounded-sm bg-green-500" />
                </div>
              </div>
            </div>

            {/* Header */}
            <div className="mb-6">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/20">
                  <Lightbulb className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Oświetlenie</p>
                  <p className="text-sm font-semibold text-foreground">{lights.filter(l => l.isOn).length} aktywne</p>
                </div>
              </div>
            </div>

            {/* Lights list */}
            <div className="space-y-3">
              {lights.map((light) => (
                light.id === "bedroom" ? (
                  <div
                    key={light.id}
                    className="rounded-xl border border-border/50 bg-card/40 p-2.5 text-left"
                  >
                    <div className="space-y-2">
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-foreground">Kolor poświaty</p>
                        <p className="text-[11px] text-muted-foreground">Zmień akcent telefonu</p>
                      </div>

                      <div className="flex items-center gap-1.5">
                        {glowPresets.map((preset) => {
                          const isSelected = preset.color === selectedGlowColor

                          return (
                            <button
                              key={preset.id}
                              type="button"
                              onClick={() => setSelectedGlowColor(preset.color)}
                              className="relative h-5 w-5 rounded-full border transition-all duration-200"
                              style={{
                                backgroundColor: preset.color,
                                borderColor: isSelected ? "rgba(255,255,255,0.9)" : "rgba(255,255,255,0.12)",
                                boxShadow: isSelected ? `0 0 0 1px hsl(var(--background)), 0 0 0 2px ${preset.color}` : "none",
                              }}
                              aria-label={`Ustaw kolor ${preset.name}`}
                              aria-pressed={isSelected}
                            >
                              <span
                                className="absolute inset-0 rounded-full transition-opacity"
                                style={{ opacity: isSelected ? 1 : 0 }}
                              />
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  </div>
                ) : (
                  <button
                    key={light.id}
                    onClick={() => toggleLight(light.id)}
                    className="group relative w-full overflow-hidden rounded-2xl border border-border/50 bg-card/50 p-3 text-left transition-all hover:border-border hover:bg-card"
                  >
                    {/* Active glow */}
                    {light.isOn && (
                      <div 
                        className="absolute inset-0 opacity-10 transition-opacity"
                        style={{ backgroundColor: light.color }}
                      />
                    )}
                    
                    <div className="relative flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div 
                          className="flex h-10 w-10 items-center justify-center rounded-xl transition-all"
                          style={{ 
                            backgroundColor: light.isOn ? light.color + "20" : "transparent",
                            border: `1px solid ${light.isOn ? light.color : "hsl(var(--border))"}` 
                          }}
                        >
                          <Lightbulb 
                            className="h-5 w-5 transition-colors"
                            style={{ color: light.isOn ? light.color : "hsl(var(--muted-foreground))" }}
                          />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">{light.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {light.isOn ? `${light.brightness}%` : "Wyłączone"}
                          </p>
                        </div>
                      </div>
                    <div 
                        className="flex h-6 w-11 items-center rounded-full p-1 transition-colors"
                        style={{ backgroundColor: light.isOn ? light.color : "hsl(var(--muted))" }}
                      >
                        <div 
                          className="h-4 w-4 rounded-full bg-white shadow-sm transition-transform"
                          style={{ transform: light.isOn ? "translateX(20px)" : "translateX(0)" }}
                        />
                      </div>
                    </div>
                  </button>
                )
              ))}
            </div>

            {/* Bottom indicator */}
            <div className="absolute bottom-2 left-1/2 h-1 w-24 -translate-x-1/2 rounded-full bg-foreground/20" />
          </div>
        </div>
      </div>
    )
  }

  // Center phone - Main dashboard
  if (variant === "center") {
    return (
      <div className={`relative ${className}`}>
        {/* Main glow */}
        <div className="absolute -inset-8 rounded-[4rem] bg-primary/20 opacity-40 blur-3xl" />
        
        {/* Phone frame */}
        <div className="relative h-[580px] w-[280px] overflow-hidden rounded-[3rem] border-[8px] border-foreground/10 bg-background/95 shadow-2xl backdrop-blur-xl">
          {/* Dynamic island */}
          <div className="absolute left-1/2 top-3 z-20 h-7 w-28 -translate-x-1/2 rounded-full bg-foreground/90" />
          
          {/* Screen content */}
          <div className="relative h-full overflow-hidden bg-gradient-to-b from-background to-muted/30 px-5 pb-8 pt-14">
            {/* Status bar */}
            <div className="mb-6 flex items-center justify-between text-xs text-muted-foreground">
              <span className="font-medium">{currentTime.toLocaleTimeString("pl-PL", { hour: "2-digit", minute: "2-digit" })}</span>
              <div className="flex items-center gap-2">
                <div className="flex gap-0.5">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="h-2 w-0.5 rounded-full bg-muted-foreground" style={{ height: `${i * 2 + 2}px` }} />
                  ))}
                </div>
                <div className="h-2.5 w-5 rounded-sm border border-muted-foreground">
                  <div className="h-full w-4/5 rounded-sm bg-green-500" />
                </div>
              </div>
            </div>

            {/* Welcome */}
            <div className="mb-6">
              <p className="text-xs text-muted-foreground">Witaj w domu</p>
              <h2 className="text-xl font-bold text-foreground">SmartDom</h2>
            </div>

            {/* Quick scenes */}
            <div className="mb-6 flex gap-2">
              {[
                { id: "day", icon: Sun, label: "Dzień", color: "#f59e0b" },
                { id: "night", icon: Moon, label: "Noc", color: "#6366f1" },
              ].map(scene => (
                <button
                  key={scene.id}
                  onClick={() => handleSceneChange(scene.id as "day" | "night")}
                  className="flex flex-1 flex-col items-center gap-2 rounded-2xl border border-border/50 bg-card/50 p-3 transition-all hover:bg-card"
                  style={{ 
                    borderColor: activeScene === scene.id ? scene.color : undefined,
                    backgroundColor: activeScene === scene.id ? scene.color + "10" : undefined
                  }}
                >
                  <scene.icon 
                    className="h-5 w-5" 
                    style={{ color: activeScene === scene.id ? scene.color : "hsl(var(--muted-foreground))" }}
                  />
                  <span className="text-xs font-medium text-foreground">{scene.label}</span>
                </button>
              ))}
            </div>

            {/* Main stats */}
            <div className="mb-4 grid grid-cols-2 gap-3">
              {/* Temperature */}
              <div className="relative overflow-hidden rounded-2xl border border-border/50 bg-card/50 p-4">
                <div className="absolute -right-4 -top-4 h-16 w-16 rounded-full bg-orange-500/10" />
                <Thermometer className="mb-2 h-5 w-5 text-orange-500" />
                <p className="text-2xl font-bold text-foreground">{temperature}°</p>
                <p className="text-xs text-muted-foreground">Temperatura</p>
                <div className="mt-2 flex gap-1">
                  <button 
                    onClick={() => setTemperature(t => Math.max(16, t - 1))}
                    className="flex h-6 w-6 items-center justify-center rounded-lg bg-muted text-xs font-bold text-muted-foreground hover:bg-muted/80"
                  >
                    -
                  </button>
                  <button 
                    onClick={() => setTemperature(t => Math.min(28, t + 1))}
                    className="flex h-6 w-6 items-center justify-center rounded-lg bg-muted text-xs font-bold text-muted-foreground hover:bg-muted/80"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Security */}
              <button
                onClick={() => setSecurityArmed(a => !a)}
                className="relative overflow-hidden rounded-2xl border border-border/50 bg-card/50 p-4 text-left transition-all hover:bg-card"
              >
                <div 
                  className="absolute -right-4 -top-4 h-16 w-16 rounded-full transition-colors"
                  style={{ backgroundColor: securityArmed ? "rgba(34, 197, 94, 0.1)" : "rgba(239, 68, 68, 0.1)" }}
                />
                <Shield 
                  className="mb-2 h-5 w-5 transition-colors"
                  style={{ color: securityArmed ? "#22c55e" : "#ef4444" }}
                />
                <p className="text-sm font-bold text-foreground">Alarm</p>
                <p className="text-xs text-muted-foreground">
                  {securityArmed ? "Uzbrojony" : "Wyłączony"}
                </p>
                <div 
                  className="mt-2 h-1.5 w-12 rounded-full transition-colors"
                  style={{ backgroundColor: securityArmed ? "#22c55e" : "#ef4444" }}
                />
              </button>
            </div>

            {/* Rooms overview */}
            <div className="rounded-2xl border border-border/50 bg-card/50 p-4">
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Home className="h-4 w-4 text-primary" />
                  <span className="text-sm font-medium text-foreground">Pokoje</span>
                </div>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </div>
              <div className="grid grid-cols-2 gap-2">
                {lights.slice(0, 4).map(room => (
                  <div 
                    key={room.id}
                    className="flex items-center gap-2 rounded-xl bg-muted/50 p-2"
                  >
                    <div 
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: room.isOn ? room.color : "hsl(var(--muted-foreground))" }}
                    />
                    <span className="text-xs text-foreground">{room.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom indicator */}
            <div className="absolute bottom-3 left-1/2 h-1 w-28 -translate-x-1/2 rounded-full bg-foreground/20" />
          </div>
        </div>
      </div>
    )
  }

  // Right phone - Quick controls
  return (
    <div className={`relative ${className}`}>
      {/* Glow effect */}
      <div className="absolute -inset-4 rounded-[3rem] bg-green-500/20 opacity-30 blur-2xl" />
      
      {/* Phone frame */}
      <div className="relative h-[500px] w-[240px] overflow-hidden rounded-[2.5rem] border-[8px] border-foreground/10 bg-background/95 shadow-2xl backdrop-blur-xl">
        {/* Dynamic island */}
        <div className="absolute left-1/2 top-3 z-20 h-6 w-24 -translate-x-1/2 rounded-full bg-foreground/90" />
        
        {/* Screen content */}
        <div className="relative h-full overflow-hidden bg-gradient-to-b from-background to-muted/30 px-4 pb-6 pt-12">
          {/* Status bar */}
          <div className="mb-4 flex items-center justify-between text-xs text-muted-foreground">
            <span>{currentTime.toLocaleTimeString("pl-PL", { hour: "2-digit", minute: "2-digit" })}</span>
            <div className="flex items-center gap-1">
              <div className="h-2 w-4 rounded-sm border border-muted-foreground">
                <div className="h-full w-full rounded-sm bg-green-500" />
              </div>
            </div>
          </div>

          {/* Header */}
          <div className="mb-6">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-500/20">
                <Power className="h-4 w-4 text-green-500" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Szybkie akcje</p>
                <p className="text-sm font-semibold text-foreground">Sterowanie</p>
              </div>
            </div>
          </div>

          {/* Quick actions grid */}
          <div className="grid grid-cols-2 gap-3">
            {[
              { icon: Lightbulb, label: "Wszystkie\nświatła", color: "#3b82f6", active: true },
              { icon: Shield, label: "Alarm", color: "#22c55e", active: securityArmed },
              { icon: Thermometer, label: "Ogrzewanie", color: "#f59e0b", active: true },
              { icon: Home, label: "Tryb\ndomowy", color: "#8b5cf6", active: false },
            ].map((action, i) => (
              <button
                key={i}
                className="group relative flex flex-col items-center justify-center gap-2 overflow-hidden rounded-2xl border border-border/50 bg-card/50 p-4 transition-all hover:border-border hover:bg-card"
              >
                {action.active && (
                  <div 
                    className="absolute inset-0 opacity-10"
                    style={{ backgroundColor: action.color }}
                  />
                )}
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-xl transition-all"
                  style={{ 
                    backgroundColor: action.active ? action.color + "20" : "hsl(var(--muted))",
                    border: `1px solid ${action.active ? action.color : "transparent"}` 
                  }}
                >
                  <action.icon 
                    className="h-6 w-6"
                    style={{ color: action.active ? action.color : "hsl(var(--muted-foreground))" }}
                  />
                </div>
                <span className="text-center text-xs font-medium text-foreground whitespace-pre-line">
                  {action.label}
                </span>
              </button>
            ))}
          </div>

          {/* All off button */}
          <button className="mt-4 w-full rounded-2xl border border-red-500/30 bg-red-500/10 py-3 text-sm font-medium text-red-500 transition-all hover:bg-red-500/20">
            Wyłącz wszystko
          </button>

          {/* Energy indicator */}
          <div className="mt-4 rounded-2xl border border-border/50 bg-card/50 p-3">
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Zużycie energii</span>
              <span className="text-xs font-medium text-green-500">-12%</span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-muted">
              <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-green-500 to-emerald-400" />
            </div>
          </div>

          {/* Bottom indicator */}
          <div className="absolute bottom-2 left-1/2 h-1 w-24 -translate-x-1/2 rounded-full bg-foreground/20" />
        </div>
      </div>
    </div>
  )
}

export function PhoneMockups({ className = "" }: PhoneMockupsProps) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="h-[360px] w-[360px] rounded-full bg-primary/10 blur-[90px]" />
      </div>

      <div className="relative z-20 transform transition-transform duration-500 hover:scale-105">
        <PhoneMockup variant="center" />
      </div>
    </div>
  )
}
