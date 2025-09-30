import { Navigation } from "@/components/navigation"
import { ProjectConfigurator } from "@/components/project-configurator"

export default function ConfiguradorPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <ProjectConfigurator />
    </main>
  )
}
