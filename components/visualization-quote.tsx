"use client"

import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowLeft, Maximize2, RotateCw, Users, CheckCircle2, ArrowRight } from "lucide-react"

const SAMPLE_DESIGNS = [
  {
    id: 1,
    name: "Naturaleza Vibrante",
    artist: "María José",
    foundation: "Fundación Complementa",
    image: "/placeholder-ffq92.png",
  },
  {
    id: 2,
    name: "Geometría Armónica",
    artist: "Sebastián",
    foundation: "Fundación Incluir",
    image: "/placeholder-gjhps.png",
  },
  {
    id: 3,
    name: "Abstracto Expresivo",
    artist: "Valentina",
    foundation: "Fundación Nosotros",
    image: "/placeholder-xurt3.png",
  },
]

const ALTERNATIVE_RENDERS = [
  {
    id: 1,
    name: "Composición Central",
    image: "/placeholder-health-space.png",
    description: "Obra principal en pared central",
  },
  {
    id: 2,
    name: "Díptico Lateral",
    image: "/placeholder-corporate-space.png",
    description: "Dos obras complementarias",
  },
  {
    id: 3,
    name: "Tríptico Panorámico",
    image: "/placeholder-products.png",
    description: "Tres obras en secuencia",
  },
]

export function VisualizationQuote() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [isLoading, setIsLoading] = useState(true)
  const [selectedRender, setSelectedRender] = useState(ALTERNATIVE_RENDERS[0])
  const [showBefore, setShowBefore] = useState(false)

  const designId = searchParams.get("designId")
  const spaceType = searchParams.get("spaceType")
  const width = Number.parseFloat(searchParams.get("width") || "0")
  const height = Number.parseFloat(searchParams.get("height") || "0")
  const depth = Number.parseFloat(searchParams.get("depth") || "0")
  const artworkCount = Number.parseInt(searchParams.get("artworkCount") || "1")
  const preferences = searchParams.get("preferences")

  const selectedDesign = SAMPLE_DESIGNS.find((d) => d.id === Number.parseInt(designId || "1"))

  // Calculate quote
  const area = width * height
  const basePrice = area * 450 // $450 per m²
  const artworkPrice = artworkCount * 800 // $800 per artwork
  const installationPrice = 1200 // Fixed installation
  const certificationPrice = 500 // ATI certification
  const totalPrice = basePrice + artworkPrice + installationPrice + certificationPrice
  const artistsBenefited = Math.ceil(artworkCount * 1.5)

  useEffect(() => {
    // Simulate 3D render generation
    setTimeout(() => {
      setIsLoading(false)
    }, 3500)
  }, [])

  const handleRequestProject = () => {
    const params = new URLSearchParams({
      designId: designId || "1",
      spaceType: spaceType || "",
      width: width.toString(),
      height: height.toString(),
      depth: depth.toString(),
      artworkCount: artworkCount.toString(),
      preferences: preferences || "",
      totalPrice: totalPrice.toString(),
      artistsBenefited: artistsBenefited.toString(),
    })
    router.push(`/confirmacion?${params.toString()}`)
  }

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        <Card className="p-12">
          <div className="flex flex-col items-center justify-center space-y-6">
            <div className="relative">
              <div className="w-24 h-24 border-4 border-primary/20 rounded-full"></div>
              <div className="w-24 h-24 border-4 border-primary border-t-transparent rounded-full animate-spin absolute top-0"></div>
            </div>
            <div className="text-center">
              <h2 className="text-2xl font-bold text-foreground mb-2">Generando visualización 3D</h2>
              <p className="text-muted-foreground">Estamos creando renders personalizados de tu espacio...</p>
            </div>
            <div className="w-full max-w-md bg-muted rounded-full h-2 overflow-hidden">
              <div className="bg-primary h-full animate-pulse" style={{ width: "70%" }}></div>
            </div>
          </div>
        </Card>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-7xl">
      <Button variant="ghost" onClick={() => router.back()} className="mb-6">
        <ArrowLeft className="w-4 h-4 mr-2" />
        Volver al configurador
      </Button>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Render Section */}
        <div className="lg:col-span-2 space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Visualización de tu espacio</h1>
            <p className="text-muted-foreground">
              Explora cómo se verá el arte inclusivo en tu {spaceType?.replace("-", " ")}
            </p>
          </div>

          {/* Main Render */}
          <Card className="overflow-hidden">
            <div className="relative aspect-video bg-muted">
              <img
                src={showBefore ? "/placeholder-dhyrp.png" : selectedRender.image}
                alt="Render 3D"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 right-4 flex space-x-2">
                <Button size="sm" variant="secondary" onClick={() => setShowBefore(!showBefore)}>
                  {showBefore ? "Después" : "Antes"}
                </Button>
                <Button size="sm" variant="secondary">
                  <Maximize2 className="w-4 h-4" />
                </Button>
                <Button size="sm" variant="secondary">
                  <RotateCw className="w-4 h-4" />
                </Button>
              </div>
              <div className="absolute bottom-4 left-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm">
                Vista 360° interactiva
              </div>
            </div>
            <div className="p-4 bg-card">
              <h3 className="font-semibold text-foreground mb-1">{selectedRender.name}</h3>
              <p className="text-sm text-muted-foreground">{selectedRender.description}</p>
            </div>
          </Card>

          {/* Alternative Renders */}
          <div>
            <h2 className="text-xl font-bold text-foreground mb-4">Alternativas sugeridas</h2>
            <div className="grid grid-cols-3 gap-4">
              {ALTERNATIVE_RENDERS.map((render) => (
                <Card
                  key={render.id}
                  className={`overflow-hidden cursor-pointer transition-all hover:shadow-lg ${
                    selectedRender.id === render.id ? "ring-2 ring-primary" : ""
                  }`}
                  onClick={() => setSelectedRender(render)}
                >
                  <div className="aspect-video relative">
                    <img
                      src={render.image || "/placeholder.svg"}
                      alt={render.name}
                      className="w-full h-full object-cover"
                    />
                    {selectedRender.id === render.id && (
                      <div className="absolute top-2 right-2 bg-primary text-primary-foreground rounded-full p-1">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                    )}
                  </div>
                  <div className="p-3">
                    <p className="text-sm font-medium text-foreground">{render.name}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Selected Design Info */}
          {selectedDesign && (
            <Card className="p-6">
              <h2 className="text-xl font-bold text-foreground mb-4">Diseño seleccionado</h2>
              <div className="flex items-start space-x-4">
                <img
                  src={selectedDesign.image || "/placeholder.svg"}
                  alt={selectedDesign.name}
                  className="w-32 h-32 object-cover rounded-lg"
                />
                <div>
                  <h3 className="font-bold text-lg text-foreground mb-1">{selectedDesign.name}</h3>
                  <p className="text-sm text-muted-foreground mb-2">Por {selectedDesign.artist}</p>
                  <p className="text-sm text-muted-foreground mb-3">{selectedDesign.foundation}</p>
                  <div className="inline-flex items-center px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
                    <CheckCircle2 className="w-4 h-4 mr-1" />
                    Certificación ATI
                  </div>
                </div>
              </div>
            </Card>
          )}
        </div>

        {/* Quote Panel */}
        <div className="space-y-6">
          <Card className="p-6 sticky top-24">
            <h2 className="text-2xl font-bold text-foreground mb-6">Cotización estimada</h2>

            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Producción de obras</span>
                <span className="font-medium text-foreground">${artworkPrice.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Área a intervenir ({area.toFixed(1)}m²)</span>
                <span className="font-medium text-foreground">${basePrice.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Instalación profesional</span>
                <span className="font-medium text-foreground">${installationPrice.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Certificación ATI</span>
                <span className="font-medium text-foreground">${certificationPrice.toLocaleString()}</span>
              </div>

              <div className="border-t border-border pt-4">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-foreground">Total estimado</span>
                  <span className="text-2xl font-bold text-primary">${totalPrice.toLocaleString()}</span>
                </div>
              </div>
            </div>

            <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-4 mb-6">
              <div className="flex items-start space-x-3">
                <Users className="w-5 h-5 text-green-600 mt-0.5" />
                <div>
                  <p className="font-semibold text-foreground mb-1">Impacto social</p>
                  <p className="text-sm text-muted-foreground">
                    Este proyecto beneficiará a{" "}
                    <span className="font-bold text-green-600">{artistsBenefited} artistas</span> con síndrome de Down
                  </p>
                </div>
              </div>
            </div>

            <Button size="lg" className="w-full bg-primary hover:bg-primary/90 mb-3" onClick={handleRequestProject}>
              Solicitar proyecto
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>

            <p className="text-xs text-center text-muted-foreground">
              Un ejecutivo de Art21 se contactará contigo en 24 horas
            </p>
          </Card>

          {/* Project Details */}
          <Card className="p-6">
            <h3 className="font-bold text-foreground mb-4">Detalles del proyecto</h3>
            <div className="space-y-3 text-sm">
              <div>
                <span className="text-muted-foreground">Tipo de espacio:</span>
                <p className="font-medium text-foreground capitalize">{spaceType?.replace("-", " ")}</p>
              </div>
              <div>
                <span className="text-muted-foreground">Dimensiones:</span>
                <p className="font-medium text-foreground">
                  {width}m × {height}m × {depth}m
                </p>
              </div>
              <div>
                <span className="text-muted-foreground">Cantidad de obras:</span>
                <p className="font-medium text-foreground">{artworkCount}</p>
              </div>
              {preferences && (
                <div>
                  <span className="text-muted-foreground">Preferencias:</span>
                  <p className="font-medium text-foreground">{preferences}</p>
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
