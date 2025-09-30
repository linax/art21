"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Upload, Palette, Eye, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { useRouter } from "next/navigation"

const steps = [
  {
    icon: Upload,
    title: "Sube tu espacio",
    description:
      "Comparte fotos o video de tu espacio. Nuestro sistema detecta automáticamente las dimensiones y características del lugar.",
    color: "text-primary",
  },
  {
    icon: Palette,
    title: "Explora y selecciona",
    description:
      "Navega nuestra galería de diseños inclusivos, filtra por estilo y temática, y conoce la historia de cada artista.",
    color: "text-secondary",
  },
  {
    icon: Eye,
    title: "Visualiza en 3D",
    description:
      "Recibe renders 3D personalizados de tu espacio decorado con el arte seleccionado, más alternativas sugeridas.",
    color: "text-accent",
  },
  {
    icon: CheckCircle2,
    title: "Solicita tu proyecto",
    description:
      "Obtén cotización automática y solicita el inicio. Nuestro equipo se contacta en 24 horas para coordinar la instalación.",
    color: "text-chart-2",
  },
]

export function HowItWorks() {
  const router = useRouter()

  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-balance mb-4">Cómo funciona</h2>
          <p className="text-lg text-muted-foreground text-pretty max-w-2xl mx-auto">
            Transforma tu espacio de salud en 4 pasos simples
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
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

                  <p className="text-muted-foreground text-pretty text-sm leading-relaxed">{step.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button size="lg" className="bg-primary hover:bg-primary/90" onClick={() => router.push("/configurador")}>
            Comenzar ahora
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>

        {/* Connection lines for desktop */}
        <div className="hidden lg:block relative -mt-32 mb-16">
          <div className="absolute top-8 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-primary/50 via-secondary/50 to-accent/50" />
        </div>
      </div>
    </section>
  )
}
