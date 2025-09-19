"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Heart, Users, TrendingDown, Clock, Baby, Activity, ArrowRight, Quote, CheckCircle, Star } from "lucide-react"
import Image from "next/image"

const healthSolutions = [
  {
    id: "murales",
    title: "Murales Terapéuticos",
    description:
      "Grandes intervenciones artísticas que transforman pasillos, salas de espera y áreas comunes en espacios de sanación.",
    features: [
      "Diseños personalizados según especialidad médica",
      "Colores y formas que reducen ansiedad",
      "Temáticas de naturaleza y esperanza",
      "Instalación sin interrumpir servicios médicos",
    ],
    benefits: [
      "Reducción del 40% en niveles de estrés",
      "Mejora en la percepción del hospital",
      "Apoyo al proceso de recuperación",
      "Ambiente más humano y acogedor",
    ],
    image: "/placeholder.svg?key=health-mural",
    price: "Desde $2,500 USD",
  },
  {
    id: "senaletica",
    title: "Señalética Artística",
    description:
      "Sistema de navegación visual que combina funcionalidad con arte terapéutico para guiar y tranquilizar.",
    features: [
      "Iconografía clara y accesible",
      "Colores que reducen confusión",
      "Elementos artísticos integrados",
      "Cumplimiento de normativas médicas",
    ],
    benefits: [
      "Navegación más intuitiva",
      "Reducción de estrés por desorientación",
      "Experiencia más positiva",
      "Diferenciación institucional",
    ],
    image: "/placeholder.svg?key=health-signage",
    price: "Desde $800 USD",
  },
  {
    id: "pediatria",
    title: "Espacios Pediátricos",
    description:
      "Ambientaciones especializadas que convierten las visitas médicas en experiencias menos traumáticas para niños.",
    features: [
      "Personajes y temáticas infantiles",
      "Colores vibrantes y alegres",
      "Elementos interactivos seguros",
      "Diseños que distraen del miedo",
    ],
    benefits: [
      "Reducción del miedo en niños",
      "Colaboración en tratamientos",
      "Experiencia familiar positiva",
      "Diferenciación en pediatría",
    ],
    image: "/placeholder.svg?key=pediatric-space",
    price: "Desde $1,800 USD",
  },
]

const caseStudies = [
  {
    client: "Hospital San José",
    location: "Bogotá",
    challenge: "Altos niveles de ansiedad en pacientes de oncología",
    solution: "Murales terapéuticos con temática de jardines y naturaleza en salas de quimioterapia",
    results: [
      "45% reducción en reportes de ansiedad",
      "Mejora en adherencia a tratamientos",
      "Feedback positivo del 92% de pacientes",
      "Reconocimiento como hospital humanizado",
    ],
    image: "/placeholder.svg?key=case-hospital1",
    testimonial:
      "Los murales han transformado completamente la experiencia de nuestros pacientes. Vemos menos ansiedad y más esperanza.",
    author: "Dr. María González, Directora de Oncología",
  },
  {
    client: "Clínica Pediátrica Arcoíris",
    location: "Medellín",
    challenge: "Niños con miedo extremo a consultas médicas",
    solution: "Ambientación completa con personajes amigables y elementos interactivos",
    results: [
      "60% reducción en episodios de llanto",
      "Aumento en cooperación durante exámenes",
      "Satisfacción familiar del 98%",
      "Reducción en tiempo de consulta",
    ],
    image: "/placeholder.svg?key=case-pediatric1",
    testimonial: "Ahora los niños llegan emocionados a sus citas. Es increíble el cambio que hemos visto.",
    author: "Dra. Ana Martínez, Pediatra",
  },
]

const metrics = [
  { label: "Reducción promedio de estrés", value: "42%", icon: TrendingDown },
  { label: "Hospitales transformados", value: "15+", icon: Heart },
  { label: "Pacientes beneficiados", value: "50,000+", icon: Users },
  { label: "Tiempo de implementación", value: "2-4 semanas", icon: Clock },
]

export function HealthApplications() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center px-4 py-2 bg-red-50 rounded-full text-red-600 mb-6">
          <Heart className="w-4 h-4 mr-2" />
          <span className="text-sm font-medium">Espacios de Salud</span>
        </div>
        <h1 className="text-4xl font-bold text-balance mb-4">Arte Terapéutico para Espacios de Salud</h1>
        <p className="text-lg text-muted-foreground text-pretty max-w-3xl mx-auto">
          Transformamos hospitales y clínicas en espacios de sanación que apoyan el bienestar emocional de pacientes,
          familias y personal médico a través del arte inclusivo.
        </p>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
        {metrics.map((metric, index) => (
          <Card key={index} className="text-center">
            <CardContent className="p-6">
              <div className="flex items-center justify-center mb-3">
                <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center">
                  <metric.icon className="w-6 h-6 text-red-500" />
                </div>
              </div>
              <div className="text-2xl font-bold text-foreground mb-1">{metric.value}</div>
              <div className="text-sm text-muted-foreground">{metric.label}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Solutions */}
      <div className="mb-20">
        <h2 className="text-3xl font-bold text-center mb-12">Nuestras Soluciones</h2>

        <Tabs defaultValue="murales" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="murales" className="flex items-center gap-2">
              <Heart className="w-4 h-4" />
              Murales
            </TabsTrigger>
            <TabsTrigger value="senaletica" className="flex items-center gap-2">
              <Activity className="w-4 h-4" />
              Señalética
            </TabsTrigger>
            <TabsTrigger value="pediatria" className="flex items-center gap-2">
              <Baby className="w-4 h-4" />
              Pediatría
            </TabsTrigger>
          </TabsList>

          {healthSolutions.map((solution) => (
            <TabsContent key={solution.id} value={solution.id}>
              <Card className="overflow-hidden">
                <div className="grid lg:grid-cols-2 gap-0">
                  <div className="relative aspect-video lg:aspect-square">
                    <Image
                      src={solution.image || "/placeholder.svg"}
                      alt={solution.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute top-4 right-4">
                      <Badge className="bg-red-500 text-white">{solution.price}</Badge>
                    </div>
                  </div>

                  <CardContent className="p-8 flex flex-col justify-center">
                    <div className="space-y-6">
                      <div>
                        <h3 className="text-2xl font-bold mb-3">{solution.title}</h3>
                        <p className="text-muted-foreground text-pretty leading-relaxed">{solution.description}</p>
                      </div>

                      <div>
                        <h4 className="font-semibold mb-3">Características:</h4>
                        <div className="grid gap-2">
                          {solution.features.map((feature, index) => (
                            <div key={index} className="flex items-center gap-2 text-sm">
                              <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                              <span>{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="font-semibold mb-3">Beneficios comprobados:</h4>
                        <div className="flex flex-wrap gap-2">
                          {solution.benefits.map((benefit, index) => (
                            <Badge key={index} variant="secondary" className="text-xs">
                              {benefit}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <Button className="flex-1">
                          Solicitar cotización
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                        <Button variant="outline">Ver ejemplos</Button>
                      </div>
                    </div>
                  </CardContent>
                </div>
              </Card>
            </TabsContent>
          ))}
        </Tabs>
      </div>

      {/* Case Studies */}
      <div className="mb-20">
        <h2 className="text-3xl font-bold text-center mb-12">Casos de Éxito</h2>

        <div className="grid lg:grid-cols-2 gap-8">
          {caseStudies.map((study, index) => (
            <Card key={index} className="overflow-hidden">
              <div className="relative aspect-video">
                <Image src={study.image || "/placeholder.svg"} alt={study.client} fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-white font-bold text-lg mb-1">{study.client}</h3>
                  <p className="text-white/90 text-sm">{study.location}</p>
                </div>
              </div>

              <CardContent className="p-6">
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-red-600 mb-2">Desafío:</h4>
                    <p className="text-sm text-muted-foreground">{study.challenge}</p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-blue-600 mb-2">Solución:</h4>
                    <p className="text-sm text-muted-foreground">{study.solution}</p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-green-600 mb-2">Resultados:</h4>
                    <div className="grid gap-1">
                      {study.results.map((result, resultIndex) => (
                        <div key={resultIndex} className="flex items-center gap-2 text-sm">
                          <Star className="w-3 h-3 text-yellow-500 flex-shrink-0" />
                          <span>{result}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-muted rounded-lg p-4">
                    <Quote className="w-5 h-5 text-primary mb-2" />
                    <blockquote className="text-sm text-muted-foreground italic mb-2">"{study.testimonial}"</blockquote>
                    <cite className="text-xs font-medium">— {study.author}</cite>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* CTA */}
      <Card className="bg-gradient-to-r from-red-50 to-pink-50 border-red-200">
        <CardContent className="p-12 text-center">
          <Heart className="w-16 h-16 text-red-500 mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-balance mb-4">Transforma tu espacio de salud</h2>
          <p className="text-lg text-muted-foreground text-pretty mb-8 max-w-2xl mx-auto">
            Nuestro equipo especializado está listo para crear una solución personalizada que mejore la experiencia de
            tus pacientes y el ambiente de trabajo de tu personal.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-red-500 hover:bg-red-600">
              Solicitar evaluación gratuita
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button size="lg" variant="outline">
              Descargar catálogo
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
