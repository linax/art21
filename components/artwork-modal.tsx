"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { User, Heart, Palette, MapPin, Briefcase, MessageSquare, Share2 } from "lucide-react"
import Image from "next/image"

interface Artwork {
  id: number
  title: string
  artist: string
  artistAge: number
  foundation: string
  technique: string
  theme: string
  colors: string[]
  description: string
  image: string
  applications: string[]
  spaces: string[]
  story: string
  available: boolean
}

interface ArtworkModalProps {
  artwork: Artwork
  isOpen: boolean
  onClose: () => void
}

export function ArtworkModal({ artwork, isOpen, onClose }: ArtworkModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-balance">{artwork.title}</DialogTitle>
        </DialogHeader>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Image */}
          <div className="relative aspect-square rounded-lg overflow-hidden">
            <Image src={artwork.image || "/placeholder.svg"} alt={artwork.title} fill className="object-cover" />
            <div className="absolute top-4 right-4">
              {artwork.available ? (
                <Badge className="bg-green-500 text-white">Disponible</Badge>
              ) : (
                <Badge variant="secondary">No disponible</Badge>
              )}
            </div>
          </div>

          {/* Details */}
          <div className="space-y-6">
            {/* Artist Info */}
            <div>
              <div className="flex items-center gap-2 text-lg font-semibold mb-2">
                <User className="w-5 h-5 text-primary" />
                <span>{artwork.artist}</span>
              </div>
              <p className="text-muted-foreground">{artwork.artistAge} años</p>
              <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                <Heart className="w-4 h-4" />
                <span>{artwork.foundation}</span>
              </div>
            </div>

            <Separator />

            {/* Technical Details */}
            <div>
              <h3 className="font-semibold mb-3">Detalles técnicos</h3>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Palette className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm">Técnica: {artwork.technique}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm">Temática: {artwork.theme}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm">Colores dominantes:</span>
                  <div className="flex gap-1">
                    {artwork.colors.map((color, index) => (
                      <div
                        key={index}
                        className="w-4 h-4 rounded-full border border-border"
                        style={{ backgroundColor: color.toLowerCase() }}
                        title={color}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <Separator />

            {/* Description */}
            <div>
              <h3 className="font-semibold mb-2">Descripción</h3>
              <p className="text-muted-foreground text-pretty">{artwork.description}</p>
            </div>

            {/* Artist Story */}
            <div>
              <h3 className="font-semibold mb-2">Historia del artista</h3>
              <p className="text-muted-foreground text-pretty">{artwork.story}</p>
            </div>

            <Separator />

            {/* Applications */}
            <div>
              <h3 className="font-semibold mb-3">Aplicaciones disponibles</h3>
              <div className="flex flex-wrap gap-2">
                {artwork.applications.map((application, index) => (
                  <Badge key={index} variant="outline">
                    <Briefcase className="w-3 h-3 mr-1" />
                    {application}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Spaces */}
            <div>
              <h3 className="font-semibold mb-3">Espacios recomendados</h3>
              <div className="flex flex-wrap gap-2">
                {artwork.spaces.map((space, index) => (
                  <Badge key={index} variant="secondary">
                    <MapPin className="w-3 h-3 mr-1" />
                    {space}
                  </Badge>
                ))}
              </div>
            </div>

            <Separator />

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Button className="flex-1" disabled={!artwork.available}>
                <MessageSquare className="w-4 h-4 mr-2" />
                Solicitar para mi proyecto
              </Button>
              <Button variant="outline">
                <Share2 className="w-4 h-4 mr-2" />
                Compartir
              </Button>
            </div>

            {!artwork.available && (
              <p className="text-sm text-muted-foreground text-center">
                Esta obra no está disponible actualmente. Contáctanos para conocer obras similares.
              </p>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
