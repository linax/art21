import { Navigation } from "@/components/navigation"
import { SuccessStories } from "@/components/success-stories"

export default function CasosExitoPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <div className="pt-8">
        <SuccessStories />
      </div>
    </main>
  )
}
