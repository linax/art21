"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Heart, Building2, Star, Quote, ArrowRight, MapPin, Award, BarChart3, Clock } from "lucide-react"
import Image from "next/image"
import { CaseStudyModal } from "./case-study-modal"

// Mock data for success stories
const successStories = [
  {
    id: 1,
    title: "Transformación del Hospital San José",
    client: "Hospital San José",
    sector: "Salud",
    location: "Bogotá, Colombia",
    duration: "3 meses",
    completedDate: "Marzo 2023",
    challenge:
      "Altos niveles de ansiedad en pacientes de oncología y un ambiente hospitalario percibido como frío y deshumanizado.",
    solution:
      "Implementación de murales terapéuticos con temática de jardines y naturaleza en salas de quimioterapia, pasillos principales y áreas de espera.",
    results: [
      "45% reducción en reportes de ansiedad de pacientes",
      "92% de feedback positivo de pacientes y familias",
      "Mejora del 38% en adherencia a tratamientos",
      "Reconocimiento como 'Hospital Humanizado' por MinSalud",
    ],
    metrics: {
      patientSatisfaction: "92%",
      anxietyReduction: "45%",
      treatmentAdherence: "38%",
      staffSatisfaction: "89%",
    },
    testimonial:
      "Los murales han transformado completamente la experiencia de nuestros pacientes. Vemos menos ansiedad y más esperanza en sus rostros. El arte ha humanizado nuestro hospital de una manera que nunca imaginamos posible.",
    testimonialAuthor: "Dr. María González",
    testimonialRole: "Directora de Oncología",
    images: [
      "/placeholder.svg?key=hospital-before",
      "/placeholder.svg?key=hospital-after",
      "/placeholder.svg?key=hospital-mural1",
      "/placeholder.svg?key=hospital-mural2",
    ],
    artworks: [
      { title: "Jardín de Esperanza", artist: "María Elena Rodríguez" },
      { title: "Círculos de Vida", artist: "Carlos Mendoza" },
      { title: "Mariposas Sanadoras", artist: "Ana Sofía López" },
    ],
    impact: "Más de 15,000 pacientes beneficiados anualmente",
    featured: true,
  },
  {
    id: 2,
    title: "Oficinas Inclusivas de TechCorp",
    client: "TechCorp Solutions",
    sector: "Corporativo",
    location: "Medellín, Colombia",
    duration: "2 meses",
    completedDate: "Junio 2023",
    challenge:
      "Necesidad de reforzar valores de inclusión y diversidad, mejorar el bienestar laboral y diferenciarse como empleador responsable.",
    solution:
      "Instalación de murales colaborativos en espacios comunes, arte en salas de reuniones y programa de workshops de arte inclusivo para empleados.",
    results: [
      "80% mejora en índices de bienestar laboral",
      "Reducción del 25% en rotación de personal",
      "Certificación 'Great Place to Work'",
      "Aumento del 40% en aplicaciones de empleo",
    ],
    metrics: {
      employeeWellbeing: "80%",
      turnoverReduction: "25%",
      jobApplications: "40%",
      inclusionIndex: "95%",
    },
    testimonial:
      "Implementar estas obras en nuestras oficinas ha sido una de las mejores decisiones que hemos tomado. No solo mejoró el ambiente laboral, sino que reforzó nuestros valores de inclusión de manera tangible.",
    testimonialAuthor: "Carlos Ruiz",
    testimonialRole: "Director de Recursos Humanos",
    images: [
      "/placeholder.svg?key=office-before",
      "/placeholder.svg?key=office-after",
      "/placeholder.svg?key=office-mural1",
      "/placeholder.svg?key=office-workshop",
    ],
    artworks: [
      { title: "Conexiones Humanas", artist: "Diego Herrera" },
      { title: "Diversidad en Armonía", artist: "Lucía Morales" },
      { title: "Futuro Inclusivo", artist: "Roberto Silva" },
    ],
    impact: "500+ empleados impactados positivamente",
    featured: true,
  },
  {
    id: 3,
    title: "Clínica Pediátrica Arcoíris",
    client: "Clínica Pediátrica Arcoíris",
    sector: "Salud",
    location: "Medellín, Colombia",
    duration: "6 semanas",
    completedDate: "Agosto 2023",
    challenge: "Niños con miedo extremo a consultas médicas y experiencias traumáticas en el entorno hospitalario.",
    solution:
      "Ambientación completa con personajes amigables, elementos interactivos seguros y señalética lúdica diseñada específicamente para pediatría.",
    results: [
      "60% reducción en episodios de llanto durante consultas",
      "Aumento significativo en cooperación durante exámenes",
      "98% satisfacción de padres de familia",
      "Reducción del 30% en tiempo promedio de consulta",
    ],
    metrics: {
      cryingReduction: "60%",
      parentSatisfaction: "98%",
      consultationTime: "30%",
      childCooperation: "85%",
    },
    testimonial:
      "Es increíble el cambio que hemos visto. Ahora los niños llegan emocionados a sus citas médicas. Algunos incluso preguntan cuándo pueden volver a ver los murales.",
    testimonialAuthor: "Dra. Ana Martínez",
    testimonialRole: "Pediatra Jefe",
    images: [
      "/placeholder.svg?key=pediatric-before",
      "/placeholder.svg?key=pediatric-after",
      "/placeholder.svg?key=pediatric-characters",
      "/placeholder.svg?key=pediatric-interactive",
    ],
    artworks: [
      { title: "Aventuras Médicas", artist: "Ana Sofía López" },
      { title: "Amigos del Hospital", artist: "Lucía Morales" },
      { title: "Mundo de Colores", artist: "María Elena Rodríguez" },
    ],
    impact: "3,000+ niños atendidos en un ambiente más amigable",
    featured: false,
  },
  {
    id: 4,
    title: "Centro Comercial Plaza Verde",
    client: "Plaza Verde Shopping Center",
    sector: "Comercial",
    location: "Cali, Colombia",
    duration: "4 meses",
    completedDate: "Noviembre 2023",
    challenge:
      "Diferenciarse de la competencia y crear una experiencia de compra única que genere conexión emocional con los visitantes.",
    solution:
      "Instalación de arte rotativo en áreas comunes, creación de una galería permanente y eventos mensuales con los artistas.",
    results: [
      "25% aumento en tiempo de permanencia de visitantes",
      "Incremento del 15% en ventas generales",
      "Reconocimiento como 'Centro Comercial Socialmente Responsable'",
      "Cobertura mediática nacional e internacional",
    ],
    metrics: {
      visitDuration: "25%",
      salesIncrease: "15%",
      mediaReach: "2M+",
      socialImpact: "100%",
    },
    testimonial:
      "El arte inclusivo ha transformado nuestro centro comercial en un espacio cultural. Los visitantes no solo vienen a comprar, sino a vivir una experiencia única y significativa.",
    testimonialAuthor: "Patricia Vásquez",
    testimonialRole: "Gerente General",
    images: [
      "/placeholder.svg?key=mall-before",
      "/placeholder.svg?key=mall-after",
      "/placeholder.svg?key=mall-gallery",
      "/placeholder.svg?key=mall-event",
    ],
    artworks: [
      { title: "Encuentros Urbanos", artist: "Diego Herrera" },
      { title: "Colores de la Ciudad", artist: "Roberto Silva" },
      { title: "Comunidad Vibrante", artist: "Carlos Mendoza" },
    ],
    impact: "50,000+ visitantes mensuales expuestos al arte inclusivo",
    featured: false,
  },
]

const sectors = ["Todos", "Salud", "Corporativo", "Comercial", "Educativo"]
const locations = ["Todas", "Bogotá", "Medellín", "Cali", "Barranquilla"]

export function SuccessStories() {
  const [selectedSector, setSelectedSector] = useState("Todos")
  const [selectedLocation, setSelectedLocation] = useState("Todas")
  const [selectedStory, setSelectedStory] = useState<(typeof successStories)[0] | null>(null)

  const filteredStories = successStories.filter((story) => {
    const matchesSector = selectedSector === "Todos" || story.sector === selectedSector
    const matchesLocation = selectedLocation === "Todas" || story.location.includes(selectedLocation)
    return matchesSector && matchesLocation
  })

  const featuredStories = successStories.filter((story) => story.featured)
  const totalImpact = {
    projects: successStories.length,
    clients: successStories.length,
    satisfaction: "96%",
    socialImpact: "100%",
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center px-4 py-2 bg-green-50 rounded-full text-green-600 mb-6">
          <Award className="w-4 h-4 mr-2" />
          <span className="text-sm font-medium">Casos de Éxito</span>
        </div>
        <h1 className="text-4xl font-bold text-balance mb-4">Historias de Transformación</h1>
        <p className="text-lg text-muted-foreground text-pretty max-w-3xl mx-auto">
          Descubre cómo el arte inclusivo ha transformado espacios, mejorado experiencias y generado impacto social
          positivo en organizaciones de diferentes sectores.
        </p>
      </div>

      {/* Impact Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
        <Card className="text-center">
          <CardContent className="p-6">
            <div className="flex items-center justify-center mb-3">
              <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-green-500" />
              </div>
            </div>
            <div className="text-2xl font-bold text-foreground mb-1">{totalImpact.projects}+</div>
            <div className="text-sm text-muted-foreground">Proyectos exitosos</div>
          </CardContent>
        </Card>
        <Card className="text-center">
          <CardContent className="p-6">
            <div className="flex items-center justify-center mb-3">
              <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center">
                <Building2 className="w-6 h-6 text-blue-500" />
              </div>
            </div>
            <div className="text-2xl font-bold text-foreground mb-1">{totalImpact.clients}+</div>
            <div className="text-sm text-muted-foreground">Clientes satisfechos</div>
          </CardContent>
        </Card>
        <Card className="text-center">
          <CardContent className="p-6">
            <div className="flex items-center justify-center mb-3">
              <div className="w-12 h-12 bg-yellow-50 rounded-full flex items-center justify-center">
                <Star className="w-6 h-6 text-yellow-500" />
              </div>
            </div>
            <div className="text-2xl font-bold text-foreground mb-1">{totalImpact.satisfaction}</div>
            <div className="text-sm text-muted-foreground">Satisfacción promedio</div>
          </CardContent>
        </Card>
        <Card className="text-center">
          <CardContent className="p-6">
            <div className="flex items-center justify-center mb-3">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <Heart className="w-6 h-6 text-primary" />
              </div>
            </div>
            <div className="text-2xl font-bold text-foreground mb-1">{totalImpact.socialImpact}</div>
            <div className="text-sm text-muted-foreground">Impacto social positivo</div>
          </CardContent>
        </Card>
      </div>

      {/* Featured Stories */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">Casos Destacados</h2>
        <div className="grid lg:grid-cols-2 gap-8">
          {featuredStories.map((story) => (
            <Card
              key={story.id}
              className="group cursor-pointer hover:shadow-lg transition-all duration-300 overflow-hidden"
              onClick={() => setSelectedStory(story)}
            >
              <div className="relative aspect-video">
                <Image
                  src={story.images[1] || "/placeholder.svg"}
                  alt={story.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-green-500 text-white">Destacado</Badge>
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-white font-bold text-xl mb-2">{story.title}</h3>
                  <div className="flex items-center gap-4 text-white/90 text-sm">
                    <div className="flex items-center gap-1">
                      <Building2 className="w-4 h-4" />
                      <span>{story.sector}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      <span>{story.location}</span>
                    </div>
                  </div>
                </div>
              </div>

              <CardContent className="p-6">
                <div className="space-y-4">
                  <p className="text-muted-foreground text-sm line-clamp-2">{story.challenge}</p>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <div className="text-lg font-bold text-green-600">{Object.values(story.metrics)[0]}</div>
                      <div className="text-xs text-muted-foreground">Mejora principal</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-blue-600">{story.duration}</div>
                      <div className="text-xs text-muted-foreground">Duración</div>
                    </div>
                  </div>

                  <div className="bg-muted rounded-lg p-3">
                    <Quote className="w-4 h-4 text-primary mb-2" />
                    <p className="text-sm text-muted-foreground italic line-clamp-2">"{story.testimonial}"</p>
                    <p className="text-xs font-medium mt-1">— {story.testimonialAuthor}</p>
                  </div>

                  <Button variant="ghost" size="sm" className="w-full justify-start text-primary hover:bg-primary/10">
                    Ver caso completo
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* All Stories */}
      <div>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <h2 className="text-3xl font-bold">Todos los Casos</h2>
          <div className="flex gap-4">
            <select
              value={selectedSector}
              onChange={(e) => setSelectedSector(e.target.value)}
              className="px-3 py-2 border border-border rounded-md text-sm"
            >
              {sectors.map((sector) => (
                <option key={sector} value={sector}>
                  {sector}
                </option>
              ))}
            </select>
            <select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className="px-3 py-2 border border-border rounded-md text-sm"
            >
              {locations.map((location) => (
                <option key={location} value={location}>
                  {location}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredStories.map((story) => (
            <Card
              key={story.id}
              className="group cursor-pointer hover:shadow-md transition-all duration-300"
              onClick={() => setSelectedStory(story)}
            >
              <div className="relative aspect-video overflow-hidden rounded-t-lg">
                <Image
                  src={story.images[0] || "/placeholder.svg"}
                  alt={story.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <Badge variant="secondary">{story.sector}</Badge>
                </div>
                <div className="absolute top-4 right-4">
                  <Badge variant="outline" className="bg-white/90">
                    {story.completedDate}
                  </Badge>
                </div>
              </div>

              <CardContent className="p-4">
                <div className="space-y-3">
                  <div>
                    <h3 className="font-semibold text-lg mb-1 group-hover:text-primary transition-colors">
                      {story.client}
                    </h3>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="w-3 h-3" />
                      <span>{story.location}</span>
                      <Clock className="w-3 h-3 ml-2" />
                      <span>{story.duration}</span>
                    </div>
                  </div>

                  <p className="text-sm text-muted-foreground line-clamp-2">{story.challenge}</p>

                  <div className="flex justify-between items-center text-xs">
                    <span className="text-muted-foreground">{story.artworks.length} obras</span>
                    <span className="font-medium text-green-600">{Object.values(story.metrics)[0]} mejora</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="mt-20">
        <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
          <CardContent className="p-12 text-center">
            <Award className="w-16 h-16 text-green-500 mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-balance mb-4">¿Listo para crear tu historia de éxito?</h2>
            <p className="text-lg text-muted-foreground text-pretty mb-8 max-w-2xl mx-auto">
              Únete a las organizaciones que han transformado sus espacios y generado impacto positivo a través del arte
              inclusivo.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-green-500 hover:bg-green-600">
                Iniciar mi proyecto
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button size="lg" variant="outline">
                Descargar casos de estudio
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Case Study Modal */}
      {selectedStory && (
        <CaseStudyModal story={selectedStory} isOpen={!!selectedStory} onClose={() => setSelectedStory(null)} />
      )}
    </div>
  )
}
