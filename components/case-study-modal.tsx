"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Building2,
  MapPin,
  Calendar,
  Clock,
  TrendingUp,
  Users,
  Quote,
  CheckCircle,
  Palette,
  Share2,
  Download,
  ArrowRight,
} from "lucide-react"
import Image from "next/image"

interface CaseStudy {
  id: number
  title: string
  client: string
  sector: string
  location: string
  duration: string
  completedDate: string
  challenge: string
  solution: string
  results: string[]
  metrics: Record<string, string>
  testimonial: string
  testimonialAuthor: string
  testimonialRole: string
  images: string[]
  artworks: Array<{
    title: string
    artist: string
  }>
  impact: string
  featured: boolean
}

interface CaseStudyModalProps {
  story: CaseStudy
  isOpen: boolean
  onClose: () => void
}

export function CaseStudyModal({ story, isOpen, onClose }: CaseStudyModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-start justify-between">
            <div>
              <DialogTitle className="text-3xl font-bold text-balance mb-2">{story.title}</DialogTitle>
              <div className="flex items-center gap-4 text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Building2 className="w-4 h-4" />
                  <span>{story.client}</span>
                </div>
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  <span>{story.location}</span>
                </div>
                <Badge variant="secondary">{story.sector}</Badge>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Share2 className="w-4 h-4 mr-2" />
                Compartir
              </Button>
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Descargar PDF
              </Button>
            </div>
          </div>
        </DialogHeader>

        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Resumen</TabsTrigger>
            <TabsTrigger value="process">Proceso</TabsTrigger>
            <TabsTrigger value="results">Resultados</TabsTrigger>
            <TabsTrigger value="gallery">Galería</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Hero Image */}
            <div className="relative aspect-video rounded-lg overflow-hidden">
              <Image src={story.images[1] || "/placeholder.svg"} alt={story.title} fill className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-white/90 backdrop-blur-sm rounded-lg p-3 text-center">
                    <Calendar className="w-4 h-4 mx-auto mb-1 text-muted-foreground" />
                    <div className="text-sm font-medium">{story.completedDate}</div>
                  </div>
                  <div className="bg-white/90 backdrop-blur-sm rounded-lg p-3 text-center">
                    <Clock className="w-4 h-4 mx-auto mb-1 text-muted-foreground" />
                    <div className="text-sm font-medium">{story.duration}</div>
                  </div>
                  <div className="bg-white/90 backdrop-blur-sm rounded-lg p-3 text-center">
                    <Users className="w-4 h-4 mx-auto mb-1 text-muted-foreground" />
                    <div className="text-sm font-medium">{story.impact}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {Object.entries(story.metrics).map(([key, value], index) => (
                <Card key={index} className="text-center">
                  <CardContent className="p-4">
                    <div className="text-2xl font-bold text-primary mb-1">{value}</div>
                    <div className="text-xs text-muted-foreground capitalize">
                      {key.replace(/([A-Z])/g, " $1").toLowerCase()}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Challenge & Solution */}
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="border-red-200 bg-red-50/50">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-red-600 mb-3 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5" />
                    Desafío
                  </h3>
                  <p className="text-muted-foreground text-pretty">{story.challenge}</p>
                </CardContent>
              </Card>
              <Card className="border-green-200 bg-green-50/50">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-green-600 mb-3 flex items-center gap-2">
                    <CheckCircle className="w-5 h-5" />
                    Solución
                  </h3>
                  <p className="text-muted-foreground text-pretty">{story.solution}</p>
                </CardContent>
              </Card>
            </div>

            {/* Testimonial */}
            <Card className="bg-gradient-to-r from-primary/5 to-secondary/5 border-primary/20">
              <CardContent className="p-8">
                <Quote className="w-10 h-10 text-primary mb-4" />
                <blockquote className="text-lg text-muted-foreground italic mb-4 text-pretty">
                  "{story.testimonial}"
                </blockquote>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <Users className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <cite className="font-semibold text-foreground">{story.testimonialAuthor}</cite>
                    <div className="text-sm text-muted-foreground">{story.testimonialRole}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="process" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold mb-4">Obras implementadas</h3>
                <div className="space-y-3">
                  {story.artworks.map((artwork, index) => (
                    <Card key={index}>
                      <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                            <Palette className="w-5 h-5 text-primary" />
                          </div>
                          <div>
                            <h4 className="font-medium">{artwork.title}</h4>
                            <p className="text-sm text-muted-foreground">Por {artwork.artist}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-4">Cronología del proyecto</h3>
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <div className="w-3 h-3 bg-blue-500 rounded-full" />
                    </div>
                    <div>
                      <h4 className="font-medium">Evaluación inicial</h4>
                      <p className="text-sm text-muted-foreground">Análisis del espacio y necesidades específicas</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <div className="w-3 h-3 bg-yellow-500 rounded-full" />
                    </div>
                    <div>
                      <h4 className="font-medium">Diseño y selección</h4>
                      <p className="text-sm text-muted-foreground">Curación de obras y adaptación al contexto</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <div className="w-3 h-3 bg-green-500 rounded-full" />
                    </div>
                    <div>
                      <h4 className="font-medium">Implementación</h4>
                      <p className="text-sm text-muted-foreground">Instalación profesional y puesta en marcha</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <div className="w-3 h-3 bg-purple-500 rounded-full" />
                    </div>
                    <div>
                      <h4 className="font-medium">Seguimiento</h4>
                      <p className="text-sm text-muted-foreground">Medición de impacto y ajustes necesarios</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="results" className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold mb-4">Resultados obtenidos</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {story.results.map((result, index) => (
                  <div key={index} className="flex items-start gap-3 p-4 bg-green-50 rounded-lg">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-sm">{result}</span>
                  </div>
                ))}
              </div>
            </div>

            <Separator />

            <div>
              <h3 className="text-xl font-semibold mb-4">Métricas detalladas</h3>
              <div className="grid md:grid-cols-2 gap-6">
                {Object.entries(story.metrics).map(([key, value], index) => (
                  <Card key={index}>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium capitalize">
                          {key.replace(/([A-Z])/g, " $1").toLowerCase()}
                        </span>
                        <span className="text-2xl font-bold text-primary">{value}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-primary h-2 rounded-full"
                          style={{ width: `${Number.parseInt(value) || 50}%` }}
                        />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="gallery" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {story.images.map((image, index) => (
                <div key={index} className="relative aspect-video rounded-lg overflow-hidden">
                  <Image
                    src={image || "/placeholder.svg"}
                    alt={`${story.title} - Imagen ${index + 1}`}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        <div className="flex justify-center pt-6">
          <Button size="lg">
            Iniciar proyecto similar
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
