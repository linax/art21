import { Navigation } from "@/components/navigation"
import { HealthApplications } from "@/components/health-applications"

export default function SaludPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <div className="pt-8">
        <HealthApplications />
      </div>
    </main>
  )
}
