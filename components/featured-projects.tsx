import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight, MapPin, Heart } from "lucide-react"
import Link from "next/link"

const featuredProjects = [
  {
    id: 1,
    name: "Resonador Centro Médico Reñaca UC Christus",
    location: "Santiago, Chile",
    image: "/ucchristus_renaca.png",
    description:
      "Se realiza adaptación de mosaico del Centro UC Síndrome de Down, en nuevo resonador de Centro Médico Reñaca. Se realizó conversaciones con las distintas áreas de UC CHRISTUS y Siemens para asegurar la calidad y seguridad clínica de la instalación.",
    impact: "12 artistas beneficiados",
    artworks: 8,
    foundation: "Centro UC Síndrome de Down",
  },
  {
    id: 2,
    name: "Resonador Centro médico Vitacura, UC Christus",
    location: "Santiago, Chile",
    image: "/ucchristus_vitacura.png",
    description:
      "Intervención artística en pasillos de oncología que mejora el estado anímico de pacientes y familiares.",
    impact: "8 artistas beneficiados",
    artworks: 12,
    foundation: "Centro UC Síndrome de Down",
  },
  {
    id: 3,
    name: "Centro Médico San Joaquín - Cafetería (Prototipo)",
    location: "Santiago, Chile",
    image: "/cafeteria-hospital.jpg",
    description: "Espacio de descanso renovado con arte inclusivo que promueve bienestar y conversación.",
    impact: "Mejora bienestar staff y pacientes",
    artworks: 3,
    foundation: "Fundación Complementa",
  },
]

export function FeaturedProjects() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-balance mb-4">Proyectos destacados</h2>
          <p className="text-lg text-muted-foreground text-pretty max-w-2xl mx-auto">
            Espacios de salud transformados que demuestran el poder terapéutico del arte inclusivo
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {featuredProjects.map((project) => (
            <Card key={project.id} className="overflow-hidden group hover:shadow-xl transition-all duration-300">
              <div className="aspect-video relative overflow-hidden">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 right-3 bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-medium">
                  {project.artworks} obras
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center text-sm text-muted-foreground mb-2">
                  <MapPin className="w-4 h-4 mr-1" />
                  {project.location}
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3 text-balance">{project.name}</h3>
                <p className="text-muted-foreground text-sm mb-4 text-pretty">{project.description}</p>

                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div className="flex items-center text-sm text-green-600">
                    <Heart className="w-4 h-4 mr-1" />
                    {project.impact}
                  </div>
                  <Link href="/casos-exito">
                    <Button variant="ghost" size="sm">
                      Ver más
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </Button>
                  </Link>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Link href="/casos-exito">
            <Button size="lg" variant="outline">
              Ver todos los casos de éxito
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
