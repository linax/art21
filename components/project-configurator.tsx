"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Upload, X, ImageIcon, Video, CheckCircle2, ArrowRight, ArrowLeft } from "lucide-react"

const SAMPLE_DESIGNS = [
  {
    id: 1,
    name: "Naturaleza Vibrante",
    artist: "María José",
    foundation: "Fundación Complementa",
    image: "/placeholder-ffq92.png",
    story:
      "María José encuentra inspiración en los jardines de su fundación, donde pasa horas observando flores y mariposas.",
  },
  {
    id: 2,
    name: "Geometría Armónica",
    artist: "Sebastián",
    foundation: "Fundación Incluir",
    image: "/placeholder-gjhps.png",
    story: "Sebastián ama las formas geométricas y los colores brillantes. Su arte refleja orden y alegría.",
  },
  {
    id: 3,
    name: "Abstracto Expresivo",
    artist: "Valentina",
    foundation: "Fundación Nosotros",
    image: "/placeholder-xurt3.png",
    story: "Valentina expresa sus emociones a través de pinceladas libres y colores que transmiten energía positiva.",
  },
]

export function ProjectConfigurator() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([])
  const [isProcessing, setIsProcessing] = useState(false)
  const [detectedDimensions, setDetectedDimensions] = useState<{ width: number; height: number; depth: number } | null>(
    null,
  )
  const [selectedDesign, setSelectedDesign] = useState<(typeof SAMPLE_DESIGNS)[0] | null>(null)
  const [showDesignModal, setShowDesignModal] = useState(false)

  const [projectData, setProjectData] = useState({
    spaceType: "",
    width: "",
    height: "",
    depth: "",
    artworkCount: "1",
    preferences: "",
  })

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files)
      setUploadedFiles((prev) => [...prev, ...files])

      // Simulate processing
      setIsProcessing(true)
      setTimeout(() => {
        setDetectedDimensions({
          width: 4.5,
          height: 2.8,
          depth: 6.2,
        })
        setIsProcessing(false)
      }, 2000)
    }
  }

  const removeFile = (index: number) => {
    setUploadedFiles((prev) => prev.filter((_, i) => i !== index))
    if (uploadedFiles.length === 1) {
      setDetectedDimensions(null)
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    const files = Array.from(e.dataTransfer.files)
    setUploadedFiles((prev) => [...prev, ...files])

    setIsProcessing(true)
    setTimeout(() => {
      setDetectedDimensions({
        width: 4.5,
        height: 2.8,
        depth: 6.2,
      })
      setIsProcessing(false)
    }, 2000)
  }

  const canProceedToStep2 = uploadedFiles.length > 0 && detectedDimensions !== null
  const canProceedToStep3 = projectData.spaceType && projectData.width && projectData.height && projectData.artworkCount
  const canProceedToVisualization = selectedDesign !== null

  const handleContinueToVisualization = () => {
    // Store data in URL params to pass to visualization page
    const params = new URLSearchParams({
      designId: selectedDesign!.id.toString(),
      spaceType: projectData.spaceType,
      width: projectData.width,
      height: projectData.height,
      depth: projectData.depth,
      artworkCount: projectData.artworkCount,
      preferences: projectData.preferences,
    })
    router.push(`/visualizacion?${params.toString()}`)
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      {/* Progress Steps */}
      <div className="mb-12">
        <div className="flex items-center justify-center space-x-4">
          {[1, 2, 3].map((num) => (
            <div key={num} className="flex items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                  step >= num ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                }`}
              >
                {num}
              </div>
              {num < 3 && <div className={`w-16 h-1 mx-2 ${step > num ? "bg-primary" : "bg-muted"}`} />}
            </div>
          ))}
        </div>
        <div className="flex justify-center mt-4 space-x-20">
          <span className={`text-sm ${step >= 1 ? "text-foreground font-medium" : "text-muted-foreground"}`}>
            Subir Espacio
          </span>
          <span className={`text-sm ${step >= 2 ? "text-foreground font-medium" : "text-muted-foreground"}`}>
            Especificaciones
          </span>
          <span className={`text-sm ${step >= 3 ? "text-foreground font-medium" : "text-muted-foreground"}`}>
            Seleccionar Diseño
          </span>
        </div>
      </div>

      {/* Step 1: Upload Space */}
      {step === 1 && (
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-foreground mb-4">Sube fotos o video de tu espacio</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Nuestro sistema analizará las dimensiones automáticamente para crear una propuesta personalizada
            </p>
          </div>

          <Card className="p-8">
            <div
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              className="border-2 border-dashed border-border rounded-lg p-12 text-center hover:border-primary transition-colors cursor-pointer"
            >
              <input
                type="file"
                id="file-upload"
                className="hidden"
                multiple
                accept="image/*,video/*"
                onChange={handleFileUpload}
              />
              <label htmlFor="file-upload" className="cursor-pointer">
                <Upload className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                <p className="text-lg font-medium text-foreground mb-2">
                  Arrastra archivos aquí o haz clic para seleccionar
                </p>
                <p className="text-sm text-muted-foreground">Soporta imágenes JPG, PNG y videos MP4 (máx. 50MB)</p>
              </label>
            </div>

            {uploadedFiles.length > 0 && (
              <div className="mt-6 space-y-3">
                <h3 className="font-semibold text-foreground">Archivos subidos:</h3>
                {uploadedFiles.map((file, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <div className="flex items-center space-x-3">
                      {file.type.startsWith("image/") ? (
                        <ImageIcon className="w-5 h-5 text-primary" />
                      ) : (
                        <Video className="w-5 h-5 text-primary" />
                      )}
                      <span className="text-sm text-foreground">{file.name}</span>
                      <span className="text-xs text-muted-foreground">({(file.size / 1024 / 1024).toFixed(2)} MB)</span>
                    </div>
                    <Button variant="ghost" size="sm" onClick={() => removeFile(index)}>
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
            )}

            {isProcessing && (
              <div className="mt-6 p-4 bg-primary/10 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-primary"></div>
                  <span className="text-sm text-foreground">Procesando archivos y detectando dimensiones...</span>
                </div>
              </div>
            )}

            {detectedDimensions && !isProcessing && (
              <div className="mt-6 p-4 bg-green-500/10 rounded-lg border border-green-500/20">
                <div className="flex items-start space-x-3">
                  <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5" />
                  <div>
                    <p className="font-semibold text-foreground mb-2">Dimensiones detectadas:</p>
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Ancho:</span>
                        <span className="ml-2 font-medium text-foreground">{detectedDimensions.width}m</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Alto:</span>
                        <span className="ml-2 font-medium text-foreground">{detectedDimensions.height}m</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Profundidad:</span>
                        <span className="ml-2 font-medium text-foreground">{detectedDimensions.depth}m</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </Card>

          <div className="flex justify-end">
            <Button
              size="lg"
              onClick={() => setStep(2)}
              disabled={!canProceedToStep2}
              className="bg-primary hover:bg-primary/90"
            >
              Continuar a Especificaciones
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      )}

      {/* Step 2: Specifications */}
      {step === 2 && (
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-foreground mb-4">Especifica los detalles de tu proyecto</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Ayúdanos a entender mejor tus necesidades para crear la propuesta perfecta
            </p>
          </div>

          <Card className="p-8">
            <div className="space-y-6">
              <div>
                <Label htmlFor="spaceType" className="text-base font-semibold">
                  Tipo de espacio *
                </Label>
                <Select
                  value={projectData.spaceType}
                  onValueChange={(value) => setProjectData((prev) => ({ ...prev, spaceType: value }))}
                >
                  <SelectTrigger id="spaceType" className="mt-2">
                    <SelectValue placeholder="Selecciona el tipo de espacio" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sala-espera">Sala de espera</SelectItem>
                    <SelectItem value="pasillo">Pasillo</SelectItem>
                    <SelectItem value="habitacion">Habitación</SelectItem>
                    <SelectItem value="cafeteria">Cafetería</SelectItem>
                    <SelectItem value="recepcion">Recepción</SelectItem>
                    <SelectItem value="consultorio">Consultorio</SelectItem>
                    <SelectItem value="otro">Otro</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="width" className="text-base font-semibold">
                    Ancho (metros) *
                  </Label>
                  <Input
                    id="width"
                    type="number"
                    step="0.1"
                    placeholder="4.5"
                    value={projectData.width}
                    onChange={(e) => setProjectData((prev) => ({ ...prev, width: e.target.value }))}
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label htmlFor="height" className="text-base font-semibold">
                    Alto (metros) *
                  </Label>
                  <Input
                    id="height"
                    type="number"
                    step="0.1"
                    placeholder="2.8"
                    value={projectData.height}
                    onChange={(e) => setProjectData((prev) => ({ ...prev, height: e.target.value }))}
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label htmlFor="depth" className="text-base font-semibold">
                    Profundidad (metros)
                  </Label>
                  <Input
                    id="depth"
                    type="number"
                    step="0.1"
                    placeholder="6.2"
                    value={projectData.depth}
                    onChange={(e) => setProjectData((prev) => ({ ...prev, depth: e.target.value }))}
                    className="mt-2"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="artworkCount" className="text-base font-semibold">
                  Cantidad de obras deseadas *
                </Label>
                <Select
                  value={projectData.artworkCount}
                  onValueChange={(value) => setProjectData((prev) => ({ ...prev, artworkCount: value }))}
                >
                  <SelectTrigger id="artworkCount" className="mt-2">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1 obra</SelectItem>
                    <SelectItem value="2">2 obras</SelectItem>
                    <SelectItem value="3">3 obras</SelectItem>
                    <SelectItem value="4">4 obras</SelectItem>
                    <SelectItem value="5">5+ obras</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="preferences" className="text-base font-semibold">
                  Preferencias adicionales
                </Label>
                <Textarea
                  id="preferences"
                  placeholder="Ej: Preferimos colores cálidos, el espacio es para pediatría, necesitamos instalación urgente..."
                  value={projectData.preferences}
                  onChange={(e) => setProjectData((prev) => ({ ...prev, preferences: e.target.value }))}
                  className="mt-2 min-h-[120px]"
                />
              </div>

              {detectedDimensions && (
                <div className="p-4 bg-muted rounded-lg">
                  <p className="text-sm text-muted-foreground mb-2">Dimensiones detectadas automáticamente:</p>
                  <p className="text-sm text-foreground">
                    {detectedDimensions.width}m × {detectedDimensions.height}m × {detectedDimensions.depth}m
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Puedes ajustar estos valores manualmente si es necesario
                  </p>
                </div>
              )}
            </div>
          </Card>

          <div className="flex justify-between">
            <Button variant="outline" size="lg" onClick={() => setStep(1)}>
              <ArrowLeft className="w-5 h-5 mr-2" />
              Volver
            </Button>
            <Button
              size="lg"
              onClick={() => setStep(3)}
              disabled={!canProceedToStep3}
              className="bg-primary hover:bg-primary/90"
            >
              Continuar a Selección de Diseño
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      )}

      {/* Step 3: Select Design */}
      {step === 3 && (
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-foreground mb-4">Selecciona el diseño para tu espacio</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Cada diseño ha sido creado por artistas con síndrome de Down de nuestras fundaciones aliadas
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {SAMPLE_DESIGNS.map((design) => (
              <Card
                key={design.id}
                className={`overflow-hidden cursor-pointer transition-all hover:shadow-lg ${
                  selectedDesign?.id === design.id ? "ring-2 ring-primary" : ""
                }`}
                onClick={() => setSelectedDesign(design)}
              >
                <div className="aspect-square relative">
                  <img
                    src={design.image || "/placeholder.svg"}
                    alt={design.name}
                    className="w-full h-full object-cover"
                  />
                  {selectedDesign?.id === design.id && (
                    <div className="absolute top-3 right-3 bg-primary text-primary-foreground rounded-full p-2">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-lg text-foreground mb-1">{design.name}</h3>
                  <p className="text-sm text-muted-foreground mb-2">Por {design.artist}</p>
                  <p className="text-xs text-muted-foreground mb-3">{design.foundation}</p>
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full bg-transparent"
                    onClick={(e) => {
                      e.stopPropagation()
                      setSelectedDesign(design)
                      setShowDesignModal(true)
                    }}
                  >
                    Ver historia del artista
                  </Button>
                </div>
              </Card>
            ))}
          </div>

          {selectedDesign && (
            <Card className="p-6 bg-primary/5 border-primary/20">
              <div className="flex items-start space-x-4">
                <img
                  src={selectedDesign.image || "/placeholder.svg"}
                  alt={selectedDesign.name}
                  className="w-24 h-24 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <h3 className="font-bold text-lg text-foreground mb-1">Diseño seleccionado: {selectedDesign.name}</h3>
                  <p className="text-sm text-muted-foreground mb-2">
                    Por {selectedDesign.artist} - {selectedDesign.foundation}
                  </p>
                  <p className="text-sm text-foreground">{selectedDesign.story}</p>
                </div>
                <Button variant="ghost" size="sm" onClick={() => setSelectedDesign(null)}>
                  Cambiar
                </Button>
              </div>
            </Card>
          )}

          <div className="flex justify-between">
            <Button variant="outline" size="lg" onClick={() => setStep(2)}>
              <ArrowLeft className="w-5 h-5 mr-2" />
              Volver
            </Button>
            <Button
              size="lg"
              onClick={handleContinueToVisualization}
              disabled={!canProceedToVisualization}
              className="bg-primary hover:bg-primary/90"
            >
              Ver Visualización y Cotización
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      )}

      {/* Design Modal */}
      {showDesignModal && selectedDesign && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          onClick={() => setShowDesignModal(false)}
        >
          <Card className="max-w-2xl w-full p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-start mb-4">
              <h2 className="text-2xl font-bold text-foreground">Historia del Artista</h2>
              <Button variant="ghost" size="sm" onClick={() => setShowDesignModal(false)}>
                <X className="w-5 h-5" />
              </Button>
            </div>
            <div className="space-y-4">
              <img
                src={selectedDesign.image || "/placeholder.svg"}
                alt={selectedDesign.name}
                className="w-full h-64 object-cover rounded-lg"
              />
              <div>
                <h3 className="text-xl font-bold text-foreground mb-2">{selectedDesign.name}</h3>
                <p className="text-muted-foreground mb-1">Artista: {selectedDesign.artist}</p>
                <p className="text-muted-foreground mb-4">Fundación: {selectedDesign.foundation}</p>
                <p className="text-foreground leading-relaxed">{selectedDesign.story}</p>
              </div>
              <Button
                className="w-full bg-primary hover:bg-primary/90"
                onClick={() => {
                  setShowDesignModal(false)
                  setSelectedDesign(selectedDesign)
                }}
              >
                Usar este diseño
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}
