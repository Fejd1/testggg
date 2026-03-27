"use client"

import { useMemo, useState } from "react"
import Image, { type StaticImageData } from "next/image"
import Link from "next/link"
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  DoorOpen,
  Home,
  Info,
  Lightbulb,
  MapPin,
  Radio,
  Ruler,
  Shield,
  SlidersHorizontal,
  Speaker,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { cn } from "@/lib/utils"

import homeKitIcon from "@/icons/Apple_HomeKit_logo.svg.png"
import homeAssistantIcon from "@/icons/homeassistant.png"
import smartThingsIcon from "@/icons/smartthings-samsung-logo.avif"
import googleHomeIcon from "@/icons/google_home_new_logo_icon_159140.png"

type BuildingForm = {
  squareMeters: string
  rooms: string
  city: string
}

type CatalogProduct = {
  id: string
  name: string
  category: string
  shortDescription: string
  longDescription: string
  bullets: string[]
  priceMin: number
  priceMax: number
  iconType: "lucide" | "image"
  image?: StaticImageData
  icon?: React.ComponentType<{ className?: string }>
}

const catalog: CatalogProduct[] = [
  {
    id: "smart-bulb",
    name: "Smart Żarówka",
    category: "Oświetlenie",
    shortDescription: "Sterowanie scenami, jasnością i harmonogramami z aplikacji.",
    longDescription:
      "Energooszczędna żarówka z płynną regulacją jasności i temperatury barwowej. Działa w scenach dziennych, wieczornych i automatyzacjach opartych o obecność domowników.",
    bullets: [
      "Sterowanie głosem i z aplikacji",
      "Sceny dzień / relaks / nieobecność",
      "Automatyczne harmonogramy i grupowanie pomieszczeń",
    ],
    priceMin: 120,
    priceMax: 220,
    iconType: "lucide",
    icon: Lightbulb,
  },
  {
    id: "led-controller",
    name: "Sterownik LED",
    category: "Oświetlenie",
    shortDescription: "Obsługa taśm LED, scen świetlnych i stref oświetlenia.",
    longDescription:
      "Moduł do sterowania oświetleniem liniowym LED w salonie, kuchni lub sypialni. Pozwala tworzyć wielostrefowe sceny, ściemniać światło i reagować na harmonogram dnia.",
    bullets: [
      "Płynne ściemnianie i automatyzacje",
      "Integracja z przyciskami ściennymi",
      "Sterowanie wieloma strefami LED",
    ],
    priceMin: 290,
    priceMax: 480,
    iconType: "lucide",
    icon: SlidersHorizontal,
  },
  {
    id: "google-home",
    name: "Google Home",
    category: "Moduły sterowania",
    shortDescription: "Centralny hub głosowy do sterowania domem i scenami.",
    longDescription:
      "Głośnik z Asystentem Google pozwalający wywoływać sceny, sterować oświetleniem, ogrzewaniem i roletami. Dobrze sprawdza się jako domowe centrum komend głosowych.",
    bullets: [
      "Komendy głosowe dla całego domu",
      "Szybkie uruchamianie scen i automatyzacji",
      "Powiadomienia głosowe i integracja z kalendarzem",
    ],
    priceMin: 320,
    priceMax: 590,
    iconType: "image",
    image: googleHomeIcon,
  },
  {
    id: "apple-homekit",
    name: "Apple HomeKit",
    category: "Moduły sterowania",
    shortDescription: "Integracja z ekosystemem Apple i automatyzacjami domowymi.",
    longDescription:
      "Konfiguracja Apple HomeKit dla iPhone, iPad i Siri. Dzięki temu użytkownik steruje całym domem z poziomu aplikacji Dom, scen i automatyzacji opartych o lokalizację.",
    bullets: [
      "Sceny Siri i automatyzacje geolokalizacyjne",
      "Bezpieczna integracja z urządzeniami Apple",
      "Wspólne sterowanie dla całej rodziny",
    ],
    priceMin: 380,
    priceMax: 680,
    iconType: "image",
    image: homeKitIcon,
  },
  {
    id: "home-assistant",
    name: "Home Assistant",
    category: "Moduły sterowania",
    shortDescription: "Zaawansowana centrala dla rozbudowanych scenariuszy Smart Home.",
    longDescription:
      "System zarządzania automatyką dla bardziej rozbudowanych wdrożeń. Umożliwia integrację urządzeń wielu producentów, tworzenie złożonych scen i monitoring statusów w czasie rzeczywistym.",
    bullets: [
      "Łączenie wielu marek i protokołów",
      "Zaawansowane scenariusze i logika automatyzacji",
      "Panel administracyjny i status urządzeń live",
    ],
    priceMin: 690,
    priceMax: 1290,
    iconType: "image",
    image: homeAssistantIcon,
  },
  {
    id: "security-pack",
    name: "Pakiet bezpieczeństwa",
    category: "Bezpieczeństwo",
    shortDescription: "Czujniki, alarm i podstawowy monitoring dla wejść i stref.",
    longDescription:
      "Podstawowy zestaw zabezpieczeń obejmujący czujniki ruchu, otwarcia, scenę nocną oraz integrację alarmu z aplikacją mobilną. Projektowany pod szybkie wdrożenie w domu jednorodzinnym lub mieszkaniu.",
    bullets: [
      "Powiadomienia o naruszeniu stref",
      "Integracja z trybem nocnym i nieobecnością",
      "Możliwość rozbudowy o kamery i syreny",
    ],
    priceMin: 850,
    priceMax: 1650,
    iconType: "lucide",
    icon: Shield,
  },
  {
    id: "smartthings",
    name: "SmartThings Hub",
    category: "Bezpieczeństwo",
    shortDescription: "Hub do spinania urządzeń, scen i automatyzacji Samsung.",
    longDescription:
      "Hub Samsung SmartThings łączący urządzenia różnych producentów w jednej aplikacji. Dobrze sprawdza się przy tworzeniu codziennych scen i centralnego zarządzania urządzeniami.",
    bullets: [
      "Spójne sterowanie z poziomu jednej aplikacji",
      "Integracje z urządzeniami Samsung i Zigbee",
      "Szybkie scenariusze dzienne i nocne",
    ],
    priceMin: 420,
    priceMax: 760,
    iconType: "image",
    image: smartThingsIcon,
  },
  {
    id: "voice-panel",
    name: "Panel sterowania",
    category: "Moduły sterowania",
    shortDescription: "Ścienny punkt sterowania dla scen, temperatury i rolet.",
    longDescription:
      "Estetyczny panel sterowania montowany na ścianie, który pozwala wywołać ulubione sceny i sprawdzić podstawowe statusy instalacji. Dobrze uzupełnia sterowanie aplikacją i głosem.",
    bullets: [
      "Natychmiastowe sceny z jednego miejsca",
      "Czytelny interfejs dla domowników i gości",
      "Integracja z oświetleniem, roletami i ogrzewaniem",
    ],
    priceMin: 540,
    priceMax: 980,
    iconType: "lucide",
    icon: Radio,
  },
]

const categoryMeta = {
  "Oświetlenie": {
    icon: Lightbulb,
    description: "Źródła światła, sterowniki i sceny oświetleniowe.",
  },
  "Moduły sterowania": {
    icon: Speaker,
    description: "Huby, centrale i punkty sterowania codziennym użytkowaniem domu.",
  },
  "Bezpieczeństwo": {
    icon: Shield,
    description: "Alarm, czujniki i centralne zarządzanie bezpieczeństwem.",
  },
} as const

const majorCities = ["warszawa", "krakow", "wroclaw", "poznań", "poznan", "gdańsk", "gdansk", "katowice", "łódź", "lodz"]

function formatCurrency(value: number) {
  return new Intl.NumberFormat("pl-PL", {
    style: "currency",
    currency: "PLN",
    maximumFractionDigits: 0,
  }).format(value)
}

function ProductVisual({ product }: { product: CatalogProduct }) {
  if (product.iconType === "image" && product.image) {
    return <Image src={product.image} alt={product.name} className="h-7 w-7 rounded-xl object-contain" />
  }

  const Icon = product.icon ?? Home

  return (
    <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary">
      <Icon className="h-5 w-5" />
    </div>
  )
}

export function ConfiguratorBuilder() {
  const [step, setStep] = useState<1 | 2>(1)
  const [form, setForm] = useState<BuildingForm>({
    squareMeters: "",
    rooms: "",
    city: "",
  })
  const [selectedProducts, setSelectedProducts] = useState<string[]>(["google-home", "smart-bulb"])

  const groupedCatalog = useMemo(() => {
    return Object.entries(categoryMeta).map(([name, meta]) => ({
      name,
      ...meta,
      products: catalog.filter((product) => product.category === name),
    }))
  }, [])

  const squareMeters = Number(form.squareMeters) || 0
  const rooms = Number(form.rooms) || 0
  const cityFactor = majorCities.includes(form.city.trim().toLowerCase()) ? 1.08 : 1
  const selectedCatalog = catalog.filter((product) => selectedProducts.includes(product.id))
  const productsMin = selectedCatalog.reduce((sum, product) => sum + product.priceMin, 0)
  const productsMax = selectedCatalog.reduce((sum, product) => sum + product.priceMax, 0)
  const installationMin = Math.round((squareMeters * 34 + rooms * 280) * cityFactor)
  const installationMax = Math.round((squareMeters * 52 + rooms * 420) * cityFactor)
  const totalMin = installationMin + productsMin
  const totalMax = installationMax + productsMax
  const isStepOneValid = squareMeters > 0 && rooms > 0 && form.city.trim().length > 1

  const toggleProduct = (productId: string) => {
    setSelectedProducts((current) =>
      current.includes(productId)
        ? current.filter((id) => id !== productId)
        : [...current, productId]
    )
  }

  return (
    <section className="relative overflow-hidden bg-background pb-24 pt-32 md:pt-36">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />
        <div className="absolute left-0 top-20 h-[440px] w-[440px] rounded-full bg-primary/12 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-[380px] w-[380px] rounded-full bg-blue-500/10 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <Badge variant="outline" className="mb-4 rounded-full border-primary/20 bg-primary/5 px-3 py-1 text-primary">
              Konfigurator online
            </Badge>
            <h1 className="text-balance text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Skonfiguruj swój <span className="bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">Smart Home</span>
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
              Dwa kroki wystarczą, żeby oszacować zakres wdrożenia i widełki budżetu. Wybierz dane budynku, a potem dobierz produkty i centrale, które chcesz mieć w instalacji.
            </p>
          </div>

          <Button variant="outline" asChild className="w-fit rounded-full border-border/60 bg-background/60 backdrop-blur-sm">
            <Link href="/#hero">
              <ArrowLeft className="h-4 w-4" />
              Wróć na stronę główną
            </Link>
          </Button>
        </div>

        <div className="mb-8 flex flex-wrap gap-3">
          {[1, 2].map((stepNumber) => {
            const active = step === stepNumber
            const completed = stepNumber < step

            return (
              <div
                key={stepNumber}
                className={cn(
                  "flex min-w-[220px] items-center gap-3 rounded-2xl border px-4 py-3 backdrop-blur-sm transition-colors",
                  active ? "border-primary/40 bg-primary/10" : "border-border/50 bg-card/40",
                )}
              >
                <div
                  className={cn(
                    "flex h-9 w-9 items-center justify-center rounded-full border text-sm font-semibold",
                    active || completed
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border/60 text-muted-foreground"
                  )}
                >
                  {completed ? <Check className="h-4 w-4" /> : `0${stepNumber}`}
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {stepNumber === 1 ? "Informacje o budynku" : "Kategorie i produkty"}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {stepNumber === 1 ? "Metraż, pokoje i lokalizacja" : "Dobór urządzeń i modułów"}
                  </p>
                </div>
              </div>
            )
          })}
        </div>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start">
          <div className="space-y-6">
            {step === 1 ? (
              <Card className="rounded-[2rem] border-border/50 bg-card/60 shadow-2xl shadow-primary/5 backdrop-blur-xl">
                <CardHeader className="gap-4 px-6 pt-6 sm:px-8 sm:pt-8">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <Building2 className="h-6 w-6" />
                    </div>
                    <div>
                      <CardTitle className="text-2xl">Informacje o budynku</CardTitle>
                      <CardDescription>
                        Te dane wpływają na skalę instalacji, liczbę punktów sterowania i wstępny koszt wdrożenia.
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6 px-6 pb-6 sm:px-8 sm:pb-8">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Metry kwadratowe</label>
                      <div className="relative">
                        <Ruler className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                          type="number"
                          min="1"
                          placeholder="Np. 128"
                          value={form.squareMeters}
                          onChange={(event) => setForm((current) => ({ ...current, squareMeters: event.target.value }))}
                          className="h-12 rounded-xl border-border/60 bg-background/70 pl-10"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Liczba pomieszczeń</label>
                      <div className="relative">
                        <DoorOpen className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                          type="number"
                          min="1"
                          placeholder="Np. 6"
                          value={form.rooms}
                          onChange={(event) => setForm((current) => ({ ...current, rooms: event.target.value }))}
                          className="h-12 rounded-xl border-border/60 bg-background/70 pl-10"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_220px]">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Miasto</label>
                      <div className="relative">
                        <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                          placeholder="Np. Warszawa"
                          value={form.city}
                          onChange={(event) => setForm((current) => ({ ...current, city: event.target.value }))}
                          className="h-12 rounded-xl border-border/60 bg-background/70 pl-10"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Charakter inwestycji</label>
                      <Select defaultValue="new-build">
                        <SelectTrigger className="h-12 w-full rounded-xl border-border/60 bg-background/70">
                          <SelectValue placeholder="Wybierz" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="new-build">Nowy budynek</SelectItem>
                          <SelectItem value="retrofit">Modernizacja</SelectItem>
                          <SelectItem value="apartment">Mieszkanie</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-border/50 bg-background/60 p-5">
                    <p className="text-sm font-medium text-foreground">Co uwzględnia kalkulacja</p>
                    <div className="mt-3 grid gap-3 text-sm text-muted-foreground sm:grid-cols-3">
                      <div>Instalacja bazowa zależna od metrażu i liczby pomieszczeń.</div>
                      <div>Dobór central i urządzeń według wybranych kategorii.</div>
                      <div>Lokalne widełki kosztowe dla wdrożenia i uruchomienia.</div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
                    <Button
                      size="lg"
                      className="rounded-xl px-6"
                      onClick={() => setStep(2)}
                      disabled={!isStepOneValid}
                    >
                      Dalej do produktów
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-6">
                {groupedCatalog.map((category) => {
                  const CategoryIcon = category.icon

                  return (
                    <Card key={category.name} className="rounded-[2rem] border-border/50 bg-card/60 shadow-2xl shadow-primary/5 backdrop-blur-xl">
                      <CardHeader className="gap-3 px-6 pt-6 sm:px-8 sm:pt-8">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                              <CategoryIcon className="h-6 w-6" />
                            </div>
                            <CardTitle className="text-2xl">{category.name}</CardTitle>
                            <CardDescription className="mt-1 max-w-2xl">{category.description}</CardDescription>
                          </div>
                          <Badge variant="outline" className="rounded-full border-border/60 bg-background/50">
                            {category.products.length} opcji
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="grid gap-4 px-6 pb-6 sm:px-8 sm:pb-8 md:grid-cols-2">
                        {category.products.map((product) => {
                          const selected = selectedProducts.includes(product.id)

                          return (
                            <div
                              key={product.id}
                              className={cn(
                                "rounded-3xl border p-5 transition-colors",
                                selected
                                  ? "border-primary/40 bg-primary/8 shadow-lg shadow-primary/10"
                                  : "border-border/50 bg-background/60"
                              )}
                            >
                              <div className="flex items-start justify-between gap-4">
                                <div className="flex items-center gap-3">
                                  <ProductVisual product={product} />
                                  <div>
                                    <h3 className="font-semibold text-foreground">{product.name}</h3>
                                    <p className="mt-1 text-sm text-muted-foreground">{product.shortDescription}</p>
                                  </div>
                                </div>
                                <Dialog>
                                  <DialogTrigger asChild>
                                    <Button variant="ghost" size="icon-sm" className="rounded-full text-muted-foreground">
                                      <Info className="h-4 w-4" />
                                    </Button>
                                  </DialogTrigger>
                                  <DialogContent className="rounded-3xl border-border/60 bg-background/95 p-0 shadow-2xl backdrop-blur-xl sm:max-w-xl">
                                    <div className="p-6 sm:p-8">
                                      <DialogHeader className="gap-4 text-left">
                                        <div className="flex items-center gap-4">
                                          <ProductVisual product={product} />
                                          <div>
                                            <DialogTitle className="text-2xl">{product.name}</DialogTitle>
                                            <DialogDescription>{product.category}</DialogDescription>
                                          </div>
                                        </div>
                                      </DialogHeader>
                                      <p className="mt-6 text-sm leading-6 text-muted-foreground">{product.longDescription}</p>
                                      <div className="mt-6 space-y-3">
                                        {product.bullets.map((bullet) => (
                                          <div key={bullet} className="flex items-start gap-3 text-sm text-foreground">
                                            <span className="mt-1 h-2 w-2 rounded-full bg-primary" />
                                            <span>{bullet}</span>
                                          </div>
                                        ))}
                                      </div>
                                      <div className="mt-8 flex items-center justify-between rounded-2xl border border-border/50 bg-card/60 px-4 py-3">
                                        <span className="text-sm text-muted-foreground">Widełki dla produktu</span>
                                        <span className="text-sm font-semibold text-foreground">
                                          {formatCurrency(product.priceMin)} - {formatCurrency(product.priceMax)}
                                        </span>
                                      </div>
                                    </div>
                                  </DialogContent>
                                </Dialog>
                              </div>

                              <div className="mt-5 flex items-center justify-between gap-4">
                                <p className="text-sm font-medium text-foreground">
                                  {formatCurrency(product.priceMin)} - {formatCurrency(product.priceMax)}
                                </p>
                                <Button
                                  variant={selected ? "default" : "outline"}
                                  className="rounded-full"
                                  onClick={() => toggleProduct(product.id)}
                                >
                                  {selected ? "Dodane" : "Dodaj do wyceny"}
                                </Button>
                              </div>
                            </div>
                          )
                        })}
                      </CardContent>
                    </Card>
                  )
                })}

                <div className="flex flex-col gap-3 sm:flex-row sm:justify-between">
                  <Button variant="outline" size="lg" className="rounded-xl" onClick={() => setStep(1)}>
                    <ArrowLeft className="h-4 w-4" />
                    Wróć do budynku
                  </Button>
                  <Button size="lg" className="rounded-xl" asChild>
                    <Link href="/#contact">
                      Wyślij konfigurację do konsultacji
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            )}
          </div>

          <Card className="rounded-[2rem] border-border/50 bg-card/70 shadow-2xl shadow-primary/5 backdrop-blur-xl lg:sticky lg:top-28">
            <CardHeader className="gap-3 px-6 pt-6 sm:px-7 sm:pt-7">
              <Badge variant="outline" className="rounded-full border-emerald-500/20 bg-emerald-500/8 text-emerald-600 dark:text-emerald-400">
                Live podsumowanie
              </Badge>
              <CardTitle className="text-2xl">Szacunkowy budżet</CardTitle>
              <CardDescription>
                Widełki aktualizują się na bieżąco wraz ze zmianą danych i wyborem produktów.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6 px-6 pb-6 sm:px-7 sm:pb-7">
              <div className="rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/12 to-blue-500/8 p-5">
                <p className="text-sm text-muted-foreground">Orientacyjna wycena</p>
                <p className="mt-2 text-3xl font-bold tracking-tight text-foreground">
                  {formatCurrency(totalMin)} - {formatCurrency(totalMax)}
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  Zakres obejmuje instalację, konfigurację oraz dobór wybranych urządzeń.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                <div className="rounded-2xl border border-border/50 bg-background/60 p-4">
                  <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Budynek</p>
                  <div className="mt-3 space-y-2 text-sm text-foreground">
                    <div className="flex items-center justify-between gap-3">
                      <span>Metraż</span>
                      <span className="font-medium">{squareMeters || 0} m²</span>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <span>Pomieszczenia</span>
                      <span className="font-medium">{rooms || 0}</span>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <span>Miasto</span>
                      <span className="font-medium">{form.city || "-"}</span>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-border/50 bg-background/60 p-4">
                  <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Składniki ceny</p>
                  <div className="mt-3 space-y-2 text-sm text-foreground">
                    <div className="flex items-center justify-between gap-3">
                      <span>Instalacja bazowa</span>
                      <span className="font-medium">{formatCurrency(installationMin)} - {formatCurrency(installationMax)}</span>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <span>Wybrane produkty</span>
                      <span className="font-medium">{formatCurrency(productsMin)} - {formatCurrency(productsMax)}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-border/50 bg-background/60 p-4">
                <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Wybrane produkty</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {selectedCatalog.length > 0 ? (
                    selectedCatalog.map((product) => (
                      <Badge key={product.id} variant="outline" className="rounded-full border-border/60 bg-card/60 px-3 py-1">
                        {product.name}
                      </Badge>
                    ))
                  ) : (
                    <p className="text-sm text-muted-foreground">Dodaj produkty w kroku drugim, aby zawęzić wycenę.</p>
                  )}
                </div>
              </div>

              <div className="rounded-2xl border border-border/50 bg-background/60 p-4 text-sm text-muted-foreground">
                Finalna wycena zależy od standardu wykończenia, dostępnej infrastruktury i zakresu integracji. Ten zakres jest dobry do pierwszej rozmowy i szybkiego planowania budżetu.
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}