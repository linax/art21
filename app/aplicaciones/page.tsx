import { Navigation } from "@/components/navigation"
import { ApplicationsOverview } from "@/components/applications-overview"

export default function AplicacionesPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <div className="pt-8">
        <ApplicationsOverview />
      </div>
    </main>
  )
}
