import { Navigation } from "@/components/navigation"
import { ArtGallery } from "@/components/art-gallery"

export default function GaleriaPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <div className="pt-8">
        <ArtGallery />
      </div>
    </main>
  )
}
