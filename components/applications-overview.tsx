"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Heart, Building2, ShoppingBag, ArrowRight, Users, TrendingUp, Award, CheckCircle } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

const applications = [
  {
    id: "salud",
    title: "Intervenciones en Espacios de Salud",
    description:
      "Transformamos hospitales y clínicas en espacios de sanación y bienestar a través del arte terapéutico.",
    icon: Heart,
    color: "text-red-500",
    bgColor: "bg-red-50",
    features: [
      "Murales terapéuticos en hospitales y clínicas",
      "Señalética artística que guía y tranquiliza",
      "Ambientación de salas de espera",
      "Arte especializado para pediatría",
      "Instalaciones para terapia ocupacional",
    ],
    benefits: [
      "Reducción del estrés en pacientes",
      "Mejora del ambiente hospitalario",
      "Apoyo al proceso de sanación",
      "Humanización de espacios médicos",
    ],
    image: "/placeholder.svg?key=health-space",
    caseStudies: 12,
    clientSatisfaction: "98%",
    href: "/aplicaciones/salud",
  },
  {
    id: "corporativo",
    title: "Soluciones Corporativas",
    description:
      "Creamos ambientes laborales más inclusivos y productivos que reflejan los valores de responsabilidad social.",
    icon: Building2,
    color: "text-blue-500",
    bgColor: "bg-blue-50",
    features: [
      "Murales para oficinas y espacios comunes",
      "Arte para salas de reuniones",
      "Programas de bienestar para empleados",
      "Workshops de arte inclusivo",
      "Certificaciones de Responsabilidad Social",
    ],
    benefits: [
      "Mejora del bienestar laboral",
      "Fortalecimiento de valores inclusivos",
      "Aumento de la productividad",
      "Diferenciación como empleador",
    ],
    image: "/placeholder.svg?key=corporate-space",
    caseStudies: 25,
    clientSatisfaction: "96%",
    href: "/aplicaciones/corporativo",
  },
  {
    id: "productos",
    title: "Productos Personalizados",
    description: "Catálogo completo de productos con diseños únicos para empresas, eventos y uso personal.",
    icon: ShoppingBag,
    color: "text-green-500",
    bgColor: "bg-green-50",
    features: [
      "Tazas y botellas personalizadas",
      "Cuadernos y agendas corporativas",
      "Textiles (cojines, bolsas, camisetas)",
      "Productos digitales y fondos de pantalla",
      "Configurador online de productos",
    ],
    benefits: [
      "Regalos corporativos únicos",
      "Merchandising con propósito social",
      "Productos de alta calidad",
      "Impacto social medible",
    ],
    image: "/placeholder.svg?key=products",
    caseStudies: 50,
    clientSatisfaction: "94%",
    href: "/aplicaciones/productos",
  },
]

const stats = [
  { label: "Espacios transformados", value: "200+", icon: Building2 },
  { label: "Empresas beneficiadas", value: "85+", icon: Users },
  { label: "Impacto en bienestar", value: "95%", icon: TrendingUp },
  { label: "Proyectos exitosos", value: "100%", icon: Award },
]

export function ApplicationsOverview() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-balance mb-4">Aplicaciones y Productos</h1>
        <p className="text-lg text-muted-foreground text-pretty max-w-3xl mx-auto">
          Descubre cómo transformamos el arte inclusivo en soluciones concretas para espacios de salud, empresas y
          productos personalizados que generan impacto social positivo.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
        {stats.map((stat, index) => (
          <Card key={index} className="text-center">
            <CardContent className="p-6">
              <div className="flex items-center justify-center mb-3">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <stat.icon className="w-6 h-6 text-primary" />
                </div>
              </div>
              <div className="text-2xl font-bold text-foreground mb-1">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Applications Grid */}
      <div className="space-y-12">
        {applications.map((app, index) => (
          <Card key={app.id} className="overflow-hidden hover:shadow-lg transition-all duration-300">
            <div className={`grid lg:grid-cols-2 gap-0 ${index % 2 === 1 ? "lg:grid-flow-col-dense" : ""}`}>
              {/* Image */}
              <div className={`relative aspect-video lg:aspect-square ${index % 2 === 1 ? "lg:col-start-2" : ""}`}>
                <Image src={app.image || "/placeholder.svg"} alt={app.title} fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />

                {/* Stats overlay */}
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex justify-between items-end">
                    <div className="bg-white/90 backdrop-blur-sm rounded-lg p-3">
                      <div className="text-sm text-muted-foreground">Casos de estudio</div>
                      <div className="text-xl font-bold text-foreground">{app.caseStudies}</div>
                    </div>
                    <div className="bg-white/90 backdrop-blur-sm rounded-lg p-3">
                      <div className="text-sm text-muted-foreground">Satisfacción</div>
                      <div className="text-xl font-bold text-green-600">{app.clientSatisfaction}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <CardContent className="p-8 flex flex-col justify-center">
                <div className="space-y-6">
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <div className={`w-12 h-12 ${app.bgColor} rounded-lg flex items-center justify-center`}>
                        <app.icon className={`w-6 h-6 ${app.color}`} />
                      </div>
                      <h2 className="text-2xl font-bold text-balance">{app.title}</h2>
                    </div>
                    <p className="text-muted-foreground text-pretty leading-relaxed">{app.description}</p>
                  </div>

                  {/* Features */}
                  <div>
                    <h3 className="font-semibold mb-3">Servicios incluidos:</h3>
                    <div className="grid gap-2">
                      {app.features.slice(0, 3).map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center gap-2 text-sm">
                          <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                          <span>{feature}</span>
                        </div>
                      ))}
                      {app.features.length > 3 && (
                        <div className="text-sm text-muted-foreground">+{app.features.length - 3} servicios más</div>
                      )}
                    </div>
                  </div>

                  {/* Benefits */}
                  <div>
                    <h3 className="font-semibold mb-3">Beneficios clave:</h3>
                    <div className="flex flex-wrap gap-2">
                      {app.benefits.map((benefit, benefitIndex) => (
                        <Badge key={benefitIndex} variant="secondary" className="text-xs">
                          {benefit}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* CTA */}
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Button asChild className="flex-1">
                      <Link href={app.href}>
                        Explorar {app.title.toLowerCase()}
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Link>
                    </Button>
                    <Button variant="outline" asChild>
                      <Link href="/contacto">Solicitar cotización</Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </div>
          </Card>
        ))}
      </div>

      {/* CTA Section */}
      <div className="mt-20 text-center">
        <Card className="bg-gradient-to-r from-primary/5 to-secondary/5 border-primary/20">
          <CardContent className="p-12">
            <h2 className="text-3xl font-bold text-balance mb-4">¿Listo para transformar tu espacio?</h2>
            <p className="text-lg text-muted-foreground text-pretty mb-8 max-w-2xl mx-auto">
              Nuestro equipo está preparado para crear una solución personalizada que se adapte perfectamente a tus
              necesidades y objetivos.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href="/contacto">
                  Solicitar propuesta personalizada
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/galeria">Ver galería de arte</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
