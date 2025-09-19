"use client"

import { useState, useMemo } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Filter, Grid, List, Heart, Eye, Palette, User } from "lucide-react"
import Image from "next/image"
import { ArtworkModal } from "./artwork-modal"

// Mock data for artworks
const artworks = [
  {
    id: 1,
    title: "Jardín de Esperanza",
    artist: "María Elena Rodríguez",
    artistAge: 28,
    foundation: "Fundación Esperanza",
    technique: "Acuarela",
    theme: "Naturaleza",
    colors: ["Verde", "Azul", "Amarillo"],
    description:
      "Una obra vibrante que representa la esperanza y el crecimiento personal a través de elementos naturales.",
    image: "/placeholder-ffq92.png",
    applications: ["Murales", "Productos personalizados"],
    spaces: ["Centros médicos", "Oficinas corporativas"],
    story: "María Elena se inspiró en el jardín de su fundación para crear esta obra que transmite paz y tranquilidad.",
    available: true,
  },
  {
    id: 2,
    title: "Círculos de Alegría",
    artist: "Carlos Mendoza",
    artistAge: 32,
    foundation: "Fundación Arcoíris",
    technique: "Óleo",
    theme: "Abstracto",
    colors: ["Rojo", "Naranja", "Amarillo"],
    description:
      "Composición abstracta que celebra la diversidad y la inclusión a través de formas circulares dinámicas.",
    image: "/placeholder-gjhps.png",
    applications: ["Instalaciones digitales", "Murales"],
    spaces: ["Espacios públicos", "Oficinas corporativas"],
    story: "Carlos expresa su visión del mundo como un lugar lleno de posibilidades y conexiones humanas.",
    available: true,
  },
  {
    id: 3,
    title: "Mariposas del Alma",
    artist: "Ana Sofía López",
    artistAge: 25,
    foundation: "Fundación Esperanza",
    technique: "Mixta",
    theme: "Figurativo",
    colors: ["Púrpura", "Rosa", "Azul"],
    description: "Delicadas mariposas que simbolizan la transformación personal y el crecimiento espiritual.",
    image: "/placeholder-xurt3.png",
    applications: ["Productos personalizados", "Señalética artística"],
    spaces: ["Centros médicos", "Salas de espera"],
    story: "Ana Sofía encuentra en las mariposas una metáfora perfecta de su propio proceso de crecimiento.",
    available: false,
  },
  {
    id: 4,
    title: "Mandala de Paz",
    artist: "Diego Herrera",
    artistAge: 30,
    foundation: "Fundación Luz",
    technique: "Digital",
    theme: "Mandálicos",
    colors: ["Azul", "Verde", "Blanco"],
    description:
      "Mandala intrincado que invita a la meditación y la reflexión, creado digitalmente con gran precisión.",
    image: "/placeholder-473ie.png",
    applications: ["Instalaciones digitales", "Ambientación"],
    spaces: ["Centros médicos", "Espacios de meditación"],
    story: "Diego descubrió en el arte digital una nueva forma de expresar su búsqueda interior de paz.",
    available: true,
  },
  {
    id: 5,
    title: "Bosque Encantado",
    artist: "Lucía Morales",
    artistAge: 27,
    foundation: "Fundación Arcoíris",
    technique: "Acuarela",
    theme: "Naturaleza",
    colors: ["Verde", "Marrón", "Dorado"],
    description: "Paisaje mágico que transporta al observador a un mundo de fantasía y conexión con la naturaleza.",
    image: "/placeholder-qq0v0.png",
    applications: ["Murales", "Workshops"],
    spaces: ["Espacios públicos", "Centros educativos"],
    story: "Lucía plasma en esta obra su amor por los cuentos de hadas y la naturaleza.",
    available: true,
  },
  {
    id: 6,
    title: "Geometría del Corazón",
    artist: "Roberto Silva",
    artistAge: 29,
    foundation: "Fundación Luz",
    technique: "Óleo",
    theme: "Abstracto",
    colors: ["Rojo", "Negro", "Blanco"],
    description: "Composición geométrica que explora las emociones humanas a través de formas y contrastes.",
    image: "/placeholder-35ldj.png",
    applications: ["Murales", "Arte para salas de reuniones"],
    spaces: ["Oficinas corporativas", "Espacios corporativos"],
    story: "Roberto combina su pasión por las matemáticas con su expresión artística.",
    available: true,
  },
]

const filters = {
  techniques: ["Todas", "Acuarela", "Óleo", "Digital", "Mixta"],
  themes: ["Todos", "Naturaleza", "Abstracto", "Figurativo", "Mandálicos"],
  foundations: ["Todas", "Fundación Esperanza", "Fundación Arcoíris", "Fundación Luz"],
  applications: [
    "Todas",
    "Murales",
    "Productos personalizados",
    "Instalaciones digitales",
    "Señalética artística",
    "Ambientación",
    "Workshops",
  ],
  spaces: [
    "Todos",
    "Centros médicos",
    "Oficinas corporativas",
    "Espacios públicos",
    "Salas de espera",
    "Espacios de meditación",
    "Centros educativos",
  ],
  colors: [
    "Todos",
    "Rojo",
    "Verde",
    "Azul",
    "Amarillo",
    "Rosa",
    "Púrpura",
    "Naranja",
    "Marrón",
    "Negro",
    "Blanco",
    "Dorado",
  ],
}

export function ArtGallery() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedTechnique, setSelectedTechnique] = useState("Todas")
  const [selectedTheme, setSelectedTheme] = useState("Todos")
  const [selectedFoundation, setSelectedFoundation] = useState("Todas")
  const [selectedApplication, setSelectedApplication] = useState("Todas")
  const [selectedSpace, setSelectedSpace] = useState("Todos")
  const [selectedColor, setSelectedColor] = useState("Todos")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [selectedArtwork, setSelectedArtwork] = useState<(typeof artworks)[0] | null>(null)
  const [showAvailableOnly, setShowAvailableOnly] = useState(false)

  const filteredArtworks = useMemo(() => {
    return artworks.filter((artwork) => {
      const matchesSearch =
        artwork.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        artwork.artist.toLowerCase().includes(searchTerm.toLowerCase()) ||
        artwork.description.toLowerCase().includes(searchTerm.toLowerCase())

      const matchesTechnique = selectedTechnique === "Todas" || artwork.technique === selectedTechnique
      const matchesTheme = selectedTheme === "Todos" || artwork.theme === selectedTheme
      const matchesFoundation = selectedFoundation === "Todas" || artwork.foundation === selectedFoundation
      const matchesApplication = selectedApplication === "Todas" || artwork.applications.includes(selectedApplication)
      const matchesSpace = selectedSpace === "Todos" || artwork.spaces.includes(selectedSpace)
      const matchesColor = selectedColor === "Todos" || artwork.colors.includes(selectedColor)
      const matchesAvailability = !showAvailableOnly || artwork.available

      return (
        matchesSearch &&
        matchesTechnique &&
        matchesTheme &&
        matchesFoundation &&
        matchesApplication &&
        matchesSpace &&
        matchesColor &&
        matchesAvailability
      )
    })
  }, [
    searchTerm,
    selectedTechnique,
    selectedTheme,
    selectedFoundation,
    selectedApplication,
    selectedSpace,
    selectedColor,
    showAvailableOnly,
  ])

  const clearFilters = () => {
    setSearchTerm("")
    setSelectedTechnique("Todas")
    setSelectedTheme("Todos")
    setSelectedFoundation("Todas")
    setSelectedApplication("Todas")
    setSelectedSpace("Todos")
    setSelectedColor("Todos")
    setShowAvailableOnly(false)
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-balance mb-4">Galería de Arte Inclusivo</h1>
        <p className="text-lg text-muted-foreground text-pretty max-w-2xl mx-auto">
          Descubre obras únicas creadas por talentosos artistas con síndrome de Down, cada una con su propia historia y
          potencial terapéutico.
        </p>
      </div>

      {/* Search and Filters */}
      <div className="bg-card rounded-lg border border-border p-6 mb-8">
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Buscar por título, artista o descripción..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant={viewMode === "grid" ? "default" : "outline"} size="sm" onClick={() => setViewMode("grid")}>
              <Grid className="w-4 h-4" />
            </Button>
            <Button variant={viewMode === "list" ? "default" : "outline"} size="sm" onClick={() => setViewMode("list")}>
              <List className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-4">
          <Select value={selectedTechnique} onValueChange={setSelectedTechnique}>
            <SelectTrigger>
              <SelectValue placeholder="Técnica" />
            </SelectTrigger>
            <SelectContent>
              {filters.techniques.map((technique) => (
                <SelectItem key={technique} value={technique}>
                  {technique}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={selectedTheme} onValueChange={setSelectedTheme}>
            <SelectTrigger>
              <SelectValue placeholder="Temática" />
            </SelectTrigger>
            <SelectContent>
              {filters.themes.map((theme) => (
                <SelectItem key={theme} value={theme}>
                  {theme}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={selectedFoundation} onValueChange={setSelectedFoundation}>
            <SelectTrigger>
              <SelectValue placeholder="Fundación" />
            </SelectTrigger>
            <SelectContent>
              {filters.foundations.map((foundation) => (
                <SelectItem key={foundation} value={foundation}>
                  {foundation}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={selectedApplication} onValueChange={setSelectedApplication}>
            <SelectTrigger>
              <SelectValue placeholder="Aplicación" />
            </SelectTrigger>
            <SelectContent>
              {filters.applications.map((application) => (
                <SelectItem key={application} value={application}>
                  {application}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={selectedSpace} onValueChange={setSelectedSpace}>
            <SelectTrigger>
              <SelectValue placeholder="Espacio" />
            </SelectTrigger>
            <SelectContent>
              {filters.spaces.map((space) => (
                <SelectItem key={space} value={space}>
                  {space}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={selectedColor} onValueChange={setSelectedColor}>
            <SelectTrigger>
              <SelectValue placeholder="Color" />
            </SelectTrigger>
            <SelectContent>
              {filters.colors.map((color) => (
                <SelectItem key={color} value={color}>
                  {color}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={showAvailableOnly}
                onChange={(e) => setShowAvailableOnly(e.target.checked)}
                className="rounded border-border"
              />
              Solo obras disponibles
            </label>
            <Badge variant="secondary">
              {filteredArtworks.length} obra{filteredArtworks.length !== 1 ? "s" : ""} encontrada
              {filteredArtworks.length !== 1 ? "s" : ""}
            </Badge>
          </div>
          <Button variant="outline" size="sm" onClick={clearFilters}>
            <Filter className="w-4 h-4 mr-2" />
            Limpiar filtros
          </Button>
        </div>
      </div>

      {/* Gallery */}
      <div
        className={
          viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" : "space-y-6"
        }
      >
        {filteredArtworks.map((artwork) => (
          <Card
            key={artwork.id}
            className={`group cursor-pointer hover:shadow-lg transition-all duration-300 ${
              viewMode === "list" ? "flex flex-col md:flex-row" : ""
            }`}
            onClick={() => setSelectedArtwork(artwork)}
          >
            <div className={viewMode === "list" ? "md:w-1/3" : "w-full"}>
              <div className="relative aspect-square overflow-hidden rounded-t-lg md:rounded-l-lg md:rounded-t-none">
                <Image
                  src={artwork.image || "/placeholder.svg"}
                  alt={artwork.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                <div className="absolute top-2 right-2 flex gap-2">
                  {artwork.available ? (
                    <Badge className="bg-green-500 text-white">Disponible</Badge>
                  ) : (
                    <Badge variant="secondary">No disponible</Badge>
                  )}
                </div>
                <div className="absolute bottom-2 left-2 flex gap-1">
                  {artwork.colors.slice(0, 3).map((color, index) => (
                    <div
                      key={index}
                      className="w-4 h-4 rounded-full border-2 border-white shadow-sm"
                      style={{ backgroundColor: color.toLowerCase() }}
                    />
                  ))}
                </div>
              </div>
            </div>

            <CardContent className={`p-4 ${viewMode === "list" ? "md:w-2/3 flex flex-col justify-between" : ""}`}>
              <div>
                <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors">
                  {artwork.title}
                </h3>
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                  <User className="w-4 h-4" />
                  <span>
                    {artwork.artist}, {artwork.artistAge} años
                  </span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                  <Heart className="w-4 h-4" />
                  <span>{artwork.foundation}</span>
                </div>
                <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{artwork.description}</p>
              </div>

              <div className="space-y-2">
                <div className="flex flex-wrap gap-1">
                  <Badge variant="outline" className="text-xs">
                    <Palette className="w-3 h-3 mr-1" />
                    {artwork.technique}
                  </Badge>
                  <Badge variant="outline" className="text-xs">
                    {artwork.theme}
                  </Badge>
                </div>

                <Button
                  variant="ghost"
                  size="sm"
                  className="w-full justify-start text-primary hover:text-primary hover:bg-primary/10"
                >
                  <Eye className="w-4 h-4 mr-2" />
                  Ver detalles
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredArtworks.length === 0 && (
        <div className="text-center py-12">
          <Palette className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">No se encontraron obras</h3>
          <p className="text-muted-foreground mb-4">Intenta ajustar los filtros o términos de búsqueda</p>
          <Button onClick={clearFilters}>Limpiar filtros</Button>
        </div>
      )}

      {/* Artwork Modal */}
      {selectedArtwork && (
        <ArtworkModal artwork={selectedArtwork} isOpen={!!selectedArtwork} onClose={() => setSelectedArtwork(null)} />
      )}
    </div>
  )
}
