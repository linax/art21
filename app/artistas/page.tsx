import { Navigation } from "@/components/navigation"
import { ArtistProfiles } from "@/components/artist-profiles"

export default function ArtistasPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <div className="pt-8">
        <ArtistProfiles />
      </div>
    </main>
  )
}
