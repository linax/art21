import { Navigation } from "@/components/navigation"
import { FoundationsDirectory } from "@/components/foundations-directory"

export default function FundacionesPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <div className="pt-8">
        <FoundationsDirectory />
      </div>
    </main>
  )
}
