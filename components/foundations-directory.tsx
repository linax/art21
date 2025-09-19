"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent } from "@/components/ui/tabs"
import { Search, Heart, MapPin, Eye, ArrowRight } from "lucide-react"
import Image from "next/image"
import { FoundationModal } from "./foundation-modal"

// Mock data for foundations
const foundations = [
  {
    id: 1,
    name: "Fundación Esperanza",
    logo: "/placeholder.svg?key=logo-esperanza",
    city: "Bogotá",
    region: "Cundinamarca",
    founded: 2010,
    mission:
      "Promover la inclusión social y el desarrollo integral de personas con síndrome de Down a través del arte, la educación y el trabajo.",
    vision:
      "Ser reconocidos como la organización líder en Colombia en la promoción de talentos artísticos de personas con síndrome de Down.",
    services: [
      "Talleres de arte terapéutico",
      "Programas de inclusión laboral",
      "Apoyo familiar integral",
      "Exposiciones y eventos culturales",
    ],
    artists: 18,
    programs: 5,
    yearsActive: 14,
    contact: {
      phone: "+57 1 234-5678",
      email: "contacto@esperanza.org.co",
      website: "www.esperanza.org.co",
      address: "Calle 123 #45-67, Bogotá",
    },
    coordinates: { lat: 4.711, lng: -74.0721 },
    image: "/placeholder.svg?key=foundation-esperanza",
    testimonial:
      "Trabajar con Art21 ha sido transformador. Ver nuestros artistas reconocidos en espacios corporativos nos llena de orgullo y esperanza.",
    director: "María Elena Rodríguez",
    achievements: [
      "Premio Nacional de Inclusión 2022",
      "Reconocimiento Ministerio de Cultura 2021",
      "Certificación ISO 9001 en programas sociales",
    ],
    featuredArtists: [
      { name: "Carlos Mendoza", specialty: "Acuarela" },
      { name: "Ana Sofía López", specialty: "Mixta" },
      { name: "Diego Herrera", specialty: "Digital" },
    ],
  },
  {
    id: 2,
    name: "Fundación Arcoíris",
    logo: "/placeholder.svg?key=logo-arcoiris",
    city: "Medellín",
    region: "Antioquia",
    founded: 2008,
    mission:
      "Crear oportunidades de expresión artística y desarrollo personal para jóvenes con discapacidad intelectual en Antioquia.",
    vision:
      "Construir una sociedad más inclusiva donde cada persona pueda desarrollar su máximo potencial artístico y humano.",
    services: [
      "Escuela de artes plásticas",
      "Terapia ocupacional",
      "Programas de autonomía personal",
      "Comercialización de obras de arte",
    ],
    artists: 25,
    programs: 7,
    yearsActive: 16,
    contact: {
      phone: "+57 4 567-8901",
      email: "info@arcoiris.org.co",
      website: "www.arcoiris.org.co",
      address: "Carrera 70 #52-20, Medellín",
    },
    coordinates: { lat: 6.2442, lng: -75.5812 },
    image: "/placeholder.svg?key=foundation-arcoiris",
    testimonial:
      "La alianza con Art21 ha abierto nuevas puertas para nuestros artistas. Es emocionante ver cómo su trabajo impacta positivamente en diferentes espacios.",
    director: "Roberto Silva Martínez",
    achievements: [
      "Mejor Programa de Arte Inclusivo 2023",
      "Alianza Estratégica con Universidad de Antioquia",
      "Reconocimiento Alcaldía de Medellín 2022",
    ],
    featuredArtists: [
      { name: "Lucía Morales", specialty: "Óleo" },
      { name: "Miguel Ángel Torres", specialty: "Escultura" },
      { name: "Sofía Ramírez", specialty: "Cerámica" },
    ],
  },
  {
    id: 3,
    name: "Fundación Luz",
    logo: "/placeholder.svg?key=logo-luz",
    city: "Cali",
    region: "Valle del Cauca",
    founded: 2012,
    mission:
      "Iluminar vidas a través del arte, proporcionando herramientas de expresión y crecimiento personal a personas con síndrome de Down.",
    vision:
      "Ser un faro de esperanza e inclusión en el Valle del Cauca, demostrando que el arte no tiene límites ni barreras.",
    services: [
      "Talleres de pintura y dibujo",
      "Arte digital y nuevas tecnologías",
      "Programas de emprendimiento artístico",
      "Acompañamiento psicosocial",
    ],
    artists: 12,
    programs: 4,
    yearsActive: 12,
    contact: {
      phone: "+57 2 345-6789",
      email: "contacto@luz.org.co",
      website: "www.luz.org.co",
      address: "Avenida 6N #23-45, Cali",
    },
    coordinates: { lat: 3.4516, lng: -76.532 },
    image: "/placeholder.svg?key=foundation-luz",
    testimonial:
      "Art21 ha sido un socio invaluable. Juntos hemos logrado que el arte de nuestros participantes llegue a lugares que nunca imaginamos.",
    director: "Ana Patricia González",
    achievements: [
      "Innovación en Arte Digital 2023",
      "Programa Piloto Gobierno Nacional",
      "Certificación en Buenas Prácticas Sociales",
    ],
    featuredArtists: [
      { name: "Roberto Silva", specialty: "Arte Digital" },
      { name: "Carmen Delgado", specialty: "Mandálicos" },
      { name: "Andrés Moreno", specialty: "Abstracto" },
    ],
  },
  {
    id: 4,
    name: "Fundación Corazones Unidos",
    logo: "/placeholder.svg?key=logo-corazones",
    city: "Barranquilla",
    region: "Atlántico",
    founded: 2015,
    mission:
      "Unir corazones a través del arte, creando puentes de inclusión y oportunidades de desarrollo para personas con discapacidad intelectual.",
    vision:
      "Ser reconocidos en la región Caribe como líderes en programas de inclusión social a través del arte y la cultura.",
    services: [
      "Talleres de arte comunitario",
      "Programas de inclusión educativa",
      "Eventos culturales inclusivos",
      "Capacitación a familias",
    ],
    artists: 15,
    programs: 6,
    yearsActive: 9,
    contact: {
      phone: "+57 5 678-9012",
      email: "unidos@corazones.org.co",
      website: "www.corazonesunidos.org.co",
      address: "Calle 84 #43-25, Barranquilla",
    },
    coordinates: { lat: 10.9639, lng: -74.7964 },
    image: "/placeholder.svg?key=foundation-corazones",
    testimonial:
      "La colaboración con Art21 ha multiplicado el impacto de nuestro trabajo. Vemos cómo el arte de nuestros participantes transforma espacios y vidas.",
    director: "Carlos Eduardo Pérez",
    achievements: [
      "Reconocimiento Regional Caribe 2022",
      "Programa Destacado MinEducación",
      "Alianza con Sector Privado Regional",
    ],
    featuredArtists: [
      { name: "Isabella Martínez", specialty: "Collage" },
      { name: "Joaquín Herrera", specialty: "Fotografía" },
      { name: "Valentina Castro", specialty: "Textiles" },
    ],
  },
]

const regions = ["Todas", "Cundinamarca", "Antioquia", "Valle del Cauca", "Atlántico"]
const cities = ["Todas", "Bogotá", "Medellín", "Cali", "Barranquilla"]

export function FoundationsDirectory() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedRegion, setSelectedRegion] = useState("Todas")
  const [selectedCity, setSelectedCity] = useState("Todas")
  const [selectedFoundation, setSelectedFoundation] = useState<(typeof foundations)[0] | null>(null)
  const [viewMode, setViewMode] = useState<"grid" | "map">("grid")

  const filteredFoundations = foundations.filter((foundation) => {
    const matchesSearch =
      foundation.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      foundation.mission.toLowerCase().includes(searchTerm.toLowerCase()) ||
      foundation.city.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesRegion = selectedRegion === "Todas" || foundation.region === selectedRegion
    const matchesCity = selectedCity === "Todas" || foundation.city === selectedCity

    return matchesSearch && matchesRegion && matchesCity
  })

  const clearFilters = () => {
    setSearchTerm("")
    setSelectedRegion("Todas")
    setSelectedCity("Todas")
  }

  const totalArtists = foundations.reduce((sum, foundation) => sum + foundation.artists, 0)
  const totalPrograms = foundations.reduce((sum, foundation) => sum + foundation.programs, 0)
  const averageYears = Math.round(
    foundations.reduce((sum, foundation) => sum + foundation.yearsActive, 0) / foundations.length,
  )

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center px-4 py-2 bg-primary/10 rounded-full text-primary mb-6">
          <Heart className="w-4 h-4 mr-2" />
          <span className="text-sm font-medium">Nuestros Aliados</span>
        </div>
        <h1 className="text-4xl font-bold text-balance mb-4">Fundaciones Aliadas</h1>
        <p className="text-lg text-muted-foreground text-pretty max-w-3xl mx-auto">
          Conoce a las organizaciones que hacen posible nuestro trabajo. Cada fundación aporta su experiencia, talento y
          compromiso para crear un impacto social positivo a través del arte inclusivo.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
        <Card className="text-center">
          <CardContent className="p-6">
            <div className="text-2xl font-bold text-primary mb-1">{foundations.length}</div>
            <div className="text-sm text-muted-foreground">Fundaciones aliadas</div>
          </CardContent>
        </Card>
        <Card className="text-center">
          <CardContent className="p-6">
            <div className="text-2xl font-bold text-secondary mb-1">{totalArtists}</div>
            <div className="text-sm text-muted-foreground">Artistas representados</div>
          </CardContent>
        </Card>
        <Card className="text-center">
          <CardContent className="p-6">
            <div className="text-2xl font-bold text-accent mb-1">{totalPrograms}</div>
            <div className="text-sm text-muted-foreground">Programas activos</div>
          </CardContent>
        </Card>
        <Card className="text-center">
          <CardContent className="p-6">
            <div className="text-2xl font-bold text-chart-2 mb-1">{averageYears}</div>
            <div className="text-sm text-muted-foreground">Años promedio de experiencia</div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <div className="bg-card rounded-lg border border-border p-6 mb-8">
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Buscar por nombre, misión o ciudad..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <Select value={selectedRegion} onValueChange={setSelectedRegion}>
            <SelectTrigger>
              <SelectValue placeholder="Región" />
            </SelectTrigger>
            <SelectContent>
              {regions.map((region) => (
                <SelectItem key={region} value={region}>
                  {region}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={selectedCity} onValueChange={setSelectedCity}>
            <SelectTrigger>
              <SelectValue placeholder="Ciudad" />
            </SelectTrigger>
            <SelectContent>
              {cities.map((city) => (
                <SelectItem key={city} value={city}>
                  {city}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <div className="flex gap-2">
            <Button
              variant={viewMode === "grid" ? "default" : "outline"}
              size="sm"
              onClick={() => setViewMode("grid")}
              className="flex-1"
            >
              Vista de tarjetas
            </Button>
            <Button
              variant={viewMode === "map" ? "default" : "outline"}
              size="sm"
              onClick={() => setViewMode("map")}
              className="flex-1"
            >
              Mapa interactivo
            </Button>
          </div>
        </div>

        <div className="flex justify-between items-center">
          <Badge variant="secondary">
            {filteredFoundations.length} fundación{filteredFoundations.length !== 1 ? "es" : ""} encontrada
            {filteredFoundations.length !== 1 ? "s" : ""}
          </Badge>
          <Button variant="outline" size="sm" onClick={clearFilters}>
            Limpiar filtros
          </Button>
        </div>
      </div>

      {/* Content Tabs */}
      <Tabs value={viewMode} onValueChange={(value) => setViewMode(value as "grid" | "map")}>
        <TabsContent value="grid">
          {/* Foundations Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredFoundations.map((foundation) => (
              <Card
                key={foundation.id}
                className="group cursor-pointer hover:shadow-lg transition-all duration-300"
                onClick={() => setSelectedFoundation(foundation)}
              >
                <div className="relative aspect-video overflow-hidden rounded-t-lg">
                  <Image
                    src={foundation.image || "/placeholder.svg"}
                    alt={foundation.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                  {/* Logo overlay */}
                  <div className="absolute top-4 left-4">
                    <div className="w-12 h-12 bg-white rounded-lg p-2 shadow-md">
                      <Image
                        src={foundation.logo || "/placeholder.svg"}
                        alt={`${foundation.name} logo`}
                        width={32}
                        height={32}
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </div>

                  {/* Years active badge */}
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-primary text-primary-foreground">{foundation.yearsActive} años</Badge>
                  </div>

                  {/* Foundation name overlay */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-white font-bold text-lg mb-1">{foundation.name}</h3>
                    <div className="flex items-center gap-2 text-white/90 text-sm">
                      <MapPin className="w-4 h-4" />
                      <span>
                        {foundation.city}, {foundation.region}
                      </span>
                    </div>
                  </div>
                </div>

                <CardContent className="p-6">
                  <div className="space-y-4">
                    <p className="text-muted-foreground text-sm line-clamp-3 text-pretty">{foundation.mission}</p>

                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <div className="text-lg font-bold text-primary">{foundation.artists}</div>
                        <div className="text-xs text-muted-foreground">Artistas</div>
                      </div>
                      <div>
                        <div className="text-lg font-bold text-secondary">{foundation.programs}</div>
                        <div className="text-xs text-muted-foreground">Programas</div>
                      </div>
                      <div>
                        <div className="text-lg font-bold text-accent">{foundation.founded}</div>
                        <div className="text-xs text-muted-foreground">Fundada</div>
                      </div>
                    </div>

                    <div>
                      <p className="text-sm font-medium mb-2">Artistas destacados:</p>
                      <div className="flex flex-wrap gap-1">
                        {foundation.featuredArtists.slice(0, 2).map((artist, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {artist.name}
                          </Badge>
                        ))}
                        {foundation.featuredArtists.length > 2 && (
                          <Badge variant="outline" className="text-xs">
                            +{foundation.featuredArtists.length - 2} más
                          </Badge>
                        )}
                      </div>
                    </div>

                    <Button
                      variant="ghost"
                      size="sm"
                      className="w-full justify-start text-primary hover:text-primary hover:bg-primary/10"
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      Ver perfil completo
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="map">
          {/* Interactive Map Placeholder */}
          <Card className="h-96">
            <CardContent className="p-8 flex items-center justify-center h-full">
              <div className="text-center">
                <MapPin className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Mapa Interactivo</h3>
                <p className="text-muted-foreground mb-4">
                  Aquí se mostraría un mapa interactivo con la ubicación de todas las fundaciones aliadas.
                </p>
                <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
                  {filteredFoundations.map((foundation) => (
                    <Button
                      key={foundation.id}
                      variant="outline"
                      size="sm"
                      onClick={() => setSelectedFoundation(foundation)}
                      className="justify-start"
                    >
                      <MapPin className="w-4 h-4 mr-2" />
                      {foundation.city}
                    </Button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {filteredFoundations.length === 0 && (
        <div className="text-center py-12">
          <Heart className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">No se encontraron fundaciones</h3>
          <p className="text-muted-foreground mb-4">Intenta ajustar los filtros o términos de búsqueda</p>
          <Button onClick={clearFilters}>Limpiar filtros</Button>
        </div>
      )}

      {/* CTA Section */}
      <div className="mt-20">
        <Card className="bg-gradient-to-r from-primary/5 to-secondary/5 border-primary/20">
          <CardContent className="p-12 text-center">
            <Heart className="w-16 h-16 text-primary mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-balance mb-4">¿Eres una fundación?</h2>
            <p className="text-lg text-muted-foreground text-pretty mb-8 max-w-2xl mx-auto">
              Si trabajas con personas con síndrome de Down y quieres ser parte de nuestra red de aliados, nos
              encantaría conocerte y explorar oportunidades de colaboración.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg">
                Únete como fundación aliada
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button size="lg" variant="outline">
                Conoce los beneficios
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Foundation Modal */}
      {selectedFoundation && (
        <FoundationModal
          foundation={selectedFoundation}
          isOpen={!!selectedFoundation}
          onClose={() => setSelectedFoundation(null)}
        />
      )}
    </div>
  )
}
