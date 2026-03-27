import { ConfiguratorBuilder } from "@/components/configurator-builder"
import { Footer } from "@/components/footer"
import { Navbar } from "@/components/navbar"

export default function ConfiguratorPage() {
  return (
    <main className="relative min-h-screen">
      <Navbar />
      <ConfiguratorBuilder />
      <Footer />
    </main>
  )
}