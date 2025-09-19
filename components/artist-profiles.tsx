"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Heart, User, MapPin, Palette, Play } from "lucide-react"
import Image from "next/image"
import { ArtistModal } from "./artist-modal"

// Mock data for artists
const artists = [
  {
    id: 1,
    name: "María Elena Rodríguez",
    age: 28,
    foundation: "Fundación Esperanza",
    city: "Bogotá",
    specialties: ["Acuarela", "Naturaleza"],
    bio: "María Elena es una artista apasionada por la naturaleza y los colores vibrantes. Su trabajo refleja su amor por los jardines y su conexión profunda con el mundo natural.",
    story:
      "Desde pequeña, María Elena mostró un talento especial para capturar la belleza de las plantas y flores. Su obra 'Jardín de Esperanza' nació de su experiencia cuidando el jardín de su fundación, donde encontró paz y inspiración. A través de sus acuarelas, María Elena transmite mensajes de esperanza y renovación.",
    image: "/placeholder.svg?key=artist1",
    artworks: [
      { id: 1, title: "Jardín de Esperanza", image: "/placeholder.svg?key=art1" },
      { id: 2, title: "Flores del Alma", image: "/placeholder.svg?key=art2" },
      { id: 3, title: "Primavera Eterna", image: "/placeholder.svg?key=art3" },
    ],
    achievements: ["Exposición individual 2023", "Premio Mejor Acuarela 2022"],
    available: true,
    testimonial: "El arte me permite expresar todo lo que siento por la naturaleza y compartir esa alegría con otros.",
    videoUrl: null,
  },
  {
    id: 2,
    name: "Carlos Mendoza",
    age: 32,
    foundation: "Fundación Arcoíris",
    city: "Medellín",
    specialties: ["Óleo", "Abstracto"],
    bio: "Carlos es conocido por sus composiciones abstractas llenas de energía y movimiento. Su trabajo explora las emociones humanas a través de formas y colores dinámicos.",
    story:
      "Carlos descubrió su pasión por el arte abstracto cuando comenzó a experimentar con diferentes formas de expresar sus emociones. Sus 'Círculos de Alegría' representan su visión optimista del mundo y su creencia en las conexiones humanas. Cada pincelada refleja su personalidad vibrante y su deseo de inspirar alegría en otros.",
    image: "/placeholder.svg?key=artist2",
    artworks: [
      { id: 4, title: "Círculos de Alegría", image: "/placeholder.svg?key=art4" },
      { id: 5, title: "Energía Vital", image: "/placeholder.svg?key=art5" },
      { id: 6, title: "Conexiones", image: "/placeholder.svg?key=art6" },
    ],
    achievements: ["Participación en Bienal de Arte 2023", "Mención Honorífica Arte Abstracto"],
    available: true,
    testimonial:
      "Mis pinturas son como mi corazón: llenas de color y movimiento. Quiero que la gente sienta alegría cuando las vea.",
    videoUrl: "https://example.com/carlos-video",
  },
  {
    id: 3,
    name: "Ana Sofía López",
    age: 25,
    foundation: "Fundación Esperanza",
    city: "Cali",
    specialties: ["Mixta", "Figurativo"],
    bio: "Ana Sofía combina diferentes técnicas para crear obras figurativas que cuentan historias profundas sobre transformación y crecimiento personal.",
    story:
      "Las mariposas han sido siempre una fuente de inspiración para Ana Sofía. Ve en ellas un símbolo perfecto de transformación y belleza. Su serie 'Mariposas del Alma' nació de su propio proceso de crecimiento personal y su deseo de inspirar a otros a abrazar el cambio como algo hermoso y natural.",
    image: "/placeholder.svg?key=artist3",
    artworks: [
      { id: 7, title: "Mariposas del Alma", image: "/placeholder.svg?key=art7" },
      { id: 8, title: "Metamorfosis", image: "/placeholder.svg?key=art8" },
      { id: 9, title: "Vuelo Libre", image: "/placeholder.svg?key=art9" },
    ],
    achievements: ["Exposición colectiva 2023", "Reconocimiento Joven Talento"],
    available: false,
    testimonial:
      "Cada mariposa que pinto lleva un pedacito de mi alma y un mensaje de esperanza para quien la observe.",
    videoUrl: null,
  },
  {
    id: 4,
    name: "Diego Herrera",
    age: 30,
    foundation: "Fundación Luz",
    city: "Barranquilla",
    specialties: ["Digital", "Mandálicos"],
    bio: "Diego es pionero en el arte digital dentro de su comunidad. Sus mandalas digitales combinan precisión técnica con profundidad espiritual.",
    story:
      "Diego encontró en el arte digital una nueva forma de expresión que le permite crear con una precisión que antes no podía alcanzar. Sus mandalas nacen de su búsqueda interior de paz y equilibrio. Cada diseño es una meditación visual que invita al observador a encontrar su propio centro de calma.",
    image: "/placeholder.svg?key=artist4",
    artworks: [
      { id: 10, title: "Mandala de Paz", image: "/placeholder.svg?key=art10" },
      { id: 11, title: "Círculo Sagrado", image: "/placeholder.svg?key=art11" },
      { id: 12, title: "Geometría del Alma", image: "/placeholder.svg?key=art12" },
    ],
    achievements: ["Innovación en Arte Digital 2023", "Exposición Virtual Internacional"],
    available: true,
    testimonial:
      "El arte digital me permite crear mundos perfectos donde todo está en armonía. Es mi forma de meditar.",
    videoUrl: "https://example.com/diego-video",
  },
  {
    id: 5,
    name: "Lucía Morales",
    age: 27,
    foundation: "Fundación Arcoíris",
    city: "Cartagena",
    specialties: ["Acuarela", "Naturaleza"],
    bio: "Lucía crea paisajes mágicos que transportan al observador a mundos de fantasía llenos de color y vida.",
    story:
      "Inspirada por los cuentos de hadas que leía en su infancia, Lucía desarrolló un estilo único que combina la realidad con la fantasía. Su 'Bosque Encantado' es el resultado de años de perfeccionar su técnica para crear atmósferas mágicas que despiertan la imaginación y la nostalgia por la inocencia de la niñez.",
    image: "/placeholder.svg?key=artist5",
    artworks: [
      { id: 13, title: "Bosque Encantado", image: "/placeholder.svg?key=art13" },
      { id: 14, title: "Reino de Hadas", image: "/placeholder.svg?key=art14" },
      { id: 15, title: "Sendero Mágico", image: "/placeholder.svg?key=art15" },
    ],
    achievements: ["Premio Mejor Paisaje 2022", "Exposición 'Mundos Fantásticos'"],
    available: true,
    testimonial: "Pinto los mundos que veo en mis sueños, lugares donde todo es posible y la magia existe.",
    videoUrl: null,
  },
  {
    id: 6,
    name: "Roberto Silva",
    age: 29,
    foundation: "Fundación Luz",
    city: "Bucaramanga",
    specialties: ["Óleo", "Abstracto"],
    bio: "Roberto combina su amor por las matemáticas con el arte, creando composiciones geométricas que exploran las emociones humanas.",
    story:
      "Roberto siempre fue fascinado por los números y las formas geométricas. Su arte nace de la intersección entre la lógica matemática y la expresión emocional. 'Geometría del Corazón' representa su filosofía de que incluso los sentimientos más complejos pueden encontrar orden y belleza a través del arte.",
    image: "/placeholder.svg?key=artist6",
    artworks: [
      { id: 16, title: "Geometría del Corazón", image: "/placeholder.svg?key=art16" },
      { id: 17, title: "Ecuaciones Emocionales", image: "/placeholder.svg?key=art17" },
      { id: 18, title: "Simetría del Alma", image: "/placeholder.svg?key=art18" },
    ],
    achievements: ["Reconocimiento Arte y Ciencia 2023", "Exposición 'Matemáticas del Arte'"],
    available: true,
    testimonial:
      "En cada línea y cada ángulo encuentro una forma de expresar lo que siento. El arte y las matemáticas son el mismo lenguaje.",
    videoUrl: "https://example.com/roberto-video",
  },
]

const foundations = ["Todas", "Fundación Esperanza", "Fundación Arcoíris", "Fundación Luz"]
const cities = ["Todas", "Bogotá", "Medellín", "Cali", "Barranquilla", "Cartagena", "Bucaramanga"]
const specialties = [
  "Todas",
  "Acuarela",
  "Óleo",
  "Digital",
  "Mixta",
  "Naturaleza",
  "Abstracto",
  "Figurativo",
  "Mandálicos",
]

export function ArtistProfiles() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedFoundation, setSelectedFoundation] = useState("Todas")
  const [selectedCity, setSelectedCity] = useState("Todas")
  const [selectedSpecialty, setSelectedSpecialty] = useState("Todas")
  const [showAvailableOnly, setShowAvailableOnly] = useState(false)
  const [selectedArtist, setSelectedArtist] = useState<(typeof artists)[0] | null>(null)

  const filteredArtists = artists.filter((artist) => {
    const matchesSearch =
      artist.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      artist.bio.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFoundation = selectedFoundation === "Todas" || artist.foundation === selectedFoundation
    const matchesCity = selectedCity === "Todas" || artist.city === selectedCity
    const matchesSpecialty = selectedSpecialty === "Todas" || artist.specialties.includes(selectedSpecialty)
    const matchesAvailability = !showAvailableOnly || artist.available

    return matchesSearch && matchesFoundation && matchesCity && matchesSpecialty && matchesAvailability
  })

  const clearFilters = () => {
    setSearchTerm("")
    setSelectedFoundation("Todas")
    setSelectedCity("Todas")
    setSelectedSpecialty("Todas")
    setShowAvailableOnly(false)
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-balance mb-4">Nuestros Artistas</h1>
        <p className="text-lg text-muted-foreground text-pretty max-w-2xl mx-auto">
          Conoce a los talentosos artistas que dan vida a nuestras obras. Cada uno con su historia única y su visión
          particular del mundo.
        </p>
      </div>

      {/* Search and Filters */}
      <div className="bg-card rounded-lg border border-border p-6 mb-8">
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Buscar por nombre o biografía..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
          <Select value={selectedFoundation} onValueChange={setSelectedFoundation}>
            <SelectTrigger>
              <SelectValue placeholder="Fundación" />
            </SelectTrigger>
            <SelectContent>
              {foundations.map((foundation) => (
                <SelectItem key={foundation} value={foundation}>
                  {foundation}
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

          <Select value={selectedSpecialty} onValueChange={setSelectedSpecialty}>
            <SelectTrigger>
              <SelectValue placeholder="Especialidad" />
            </SelectTrigger>
            <SelectContent>
              {specialties.map((specialty) => (
                <SelectItem key={specialty} value={specialty}>
                  {specialty}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <div className="flex items-center gap-2">
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={showAvailableOnly}
                onChange={(e) => setShowAvailableOnly(e.target.checked)}
                className="rounded border-border"
              />
              Solo disponibles
            </label>
          </div>
        </div>

        <div className="flex justify-between items-center">
          <Badge variant="secondary">
            {filteredArtists.length} artista{filteredArtists.length !== 1 ? "s" : ""} encontrado
            {filteredArtists.length !== 1 ? "s" : ""}
          </Badge>
          <Button variant="outline" size="sm" onClick={clearFilters}>
            Limpiar filtros
          </Button>
        </div>
      </div>

      {/* Artists Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredArtists.map((artist) => (
          <Card
            key={artist.id}
            className="group cursor-pointer hover:shadow-lg transition-all duration-300"
            onClick={() => setSelectedArtist(artist)}
          >
            <div className="relative aspect-square overflow-hidden rounded-t-lg">
              <Image
                src={artist.image || "/placeholder.svg"}
                alt={artist.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

              {/* Status badge */}
              <div className="absolute top-4 right-4">
                {artist.available ? (
                  <Badge className="bg-green-500 text-white">Disponible</Badge>
                ) : (
                  <Badge variant="secondary">No disponible</Badge>
                )}
              </div>

              {/* Video indicator */}
              {artist.videoUrl && (
                <div className="absolute top-4 left-4">
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                    <Play className="w-4 h-4 text-primary-foreground ml-0.5" />
                  </div>
                </div>
              )}

              {/* Artist info overlay */}
              <div className="absolute bottom-4 left-4 right-4">
                <h3 className="text-white font-semibold text-lg mb-1">{artist.name}</h3>
                <p className="text-white/90 text-sm">{artist.age} años</p>
              </div>
            </div>

            <CardContent className="p-6">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Heart className="w-4 h-4" />
                  <span>{artist.foundation}</span>
                </div>

                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4" />
                  <span>{artist.city}</span>
                </div>

                <p className="text-muted-foreground text-sm line-clamp-3 text-pretty">{artist.bio}</p>

                <div className="flex flex-wrap gap-1">
                  {artist.specialties.map((specialty, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      <Palette className="w-3 h-3 mr-1" />
                      {specialty}
                    </Badge>
                  ))}
                </div>

                {/* Artwork preview */}
                <div>
                  <p className="text-sm font-medium mb-2">{artist.artworks.length} obras</p>
                  <div className="flex gap-1">
                    {artist.artworks.slice(0, 3).map((artwork, index) => (
                      <div key={index} className="w-12 h-12 relative rounded overflow-hidden">
                        <Image
                          src={artwork.image || "/placeholder.svg"}
                          alt={artwork.title}
                          fill
                          className="object-cover"
                        />
                      </div>
                    ))}
                    {artist.artworks.length > 3 && (
                      <div className="w-12 h-12 bg-muted rounded flex items-center justify-center text-xs text-muted-foreground">
                        +{artist.artworks.length - 3}
                      </div>
                    )}
                  </div>
                </div>

                <Button
                  variant="ghost"
                  size="sm"
                  className="w-full justify-start text-primary hover:text-primary hover:bg-primary/10"
                >
                  <User className="w-4 h-4 mr-2" />
                  Ver perfil completo
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredArtists.length === 0 && (
        <div className="text-center py-12">
          <User className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">No se encontraron artistas</h3>
          <p className="text-muted-foreground mb-4">Intenta ajustar los filtros o términos de búsqueda</p>
          <Button onClick={clearFilters}>Limpiar filtros</Button>
        </div>
      )}

      {/* Artist Modal */}
      {selectedArtist && (
        <ArtistModal artist={selectedArtist} isOpen={!!selectedArtist} onClose={() => setSelectedArtist(null)} />
      )}
    </div>
  )
}
