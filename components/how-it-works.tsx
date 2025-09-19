import { Card, CardContent } from "@/components/ui/card"
import { Palette, Settings, Wrench, BarChart3 } from "lucide-react"

const steps = [
  {
    icon: Palette,
    title: "Selección artística",
    description:
      "Curamos obras únicas de nuestros artistas con síndrome de Down, seleccionando piezas que generen impacto emocional y terapéutico.",
    color: "text-primary",
  },
  {
    icon: Settings,
    title: "Adaptación terapéutica",
    description:
      "Diseñamos la implementación según las necesidades específicas del espacio, considerando factores psicológicos y ambientales.",
    color: "text-secondary",
  },
  {
    icon: Wrench,
    title: "Instalación profesional",
    description:
      "Nuestros equipos especializados se encargan de cada proyecto con el máximo cuidado y atención al detalle.",
    color: "text-accent",
  },
  {
    icon: BarChart3,
    title: "Impacto medible",
    description:
      "Evaluamos el bienestar y la inclusión generada, proporcionando métricas concretas del impacto positivo.",
    color: "text-chart-2",
  },
]

export function HowItWorks() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-balance mb-4">Cómo funciona nuestro proceso</h2>
          <p className="text-lg text-muted-foreground text-pretty max-w-2xl mx-auto">
            Un enfoque sistemático que garantiza resultados excepcionales en cada proyecto
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <Card key={index} className="relative group hover:shadow-lg transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex flex-col items-center text-center">
                  <div className="relative mb-4">
                    <div className="w-16 h-16 bg-card rounded-full flex items-center justify-center border-2 border-border group-hover:border-primary/50 transition-colors">
                      <step.icon className={`w-8 h-8 ${step.color}`} />
                    </div>
                    <div className="absolute -top-2 -right-2 w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold">
                      {index + 1}
                    </div>
                  </div>

                  <h3 className="text-xl font-semibold mb-3 text-balance">{step.title}</h3>

                  <p className="text-muted-foreground text-pretty">{step.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Connection lines for desktop */}
        <div className="hidden lg:block relative -mt-32 mb-16">
          <div className="absolute top-8 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-primary/50 via-secondary/50 to-accent/50" />
        </div>
      </div>
    </section>
  )
}
