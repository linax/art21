"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Card, CardContent } from "@/components/ui/card"
import { User, Heart, MapPin, Palette, Star, Play, MessageSquare, Share2, Award, Quote } from "lucide-react"
import Image from "next/image"

interface Artist {
  id: number
  name: string
  age: number
  foundation: string
  city: string
  specialties: string[]
  bio: string
  story: string
  image: string
  artworks: Array<{
    id: number
    title: string
    image: string
  }>
  achievements: string[]
  available: boolean
  testimonial: string
  videoUrl: string | null
}

interface ArtistModalProps {
  artist: Artist
  isOpen: boolean
  onClose: () => void
}

export function ArtistModal({ artist, isOpen, onClose }: ArtistModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-3xl font-bold text-balance">{artist.name}</DialogTitle>
        </DialogHeader>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Artist Info */}
          <div className="lg:col-span-1 space-y-6">
            {/* Profile Image */}
            <div className="relative aspect-square rounded-lg overflow-hidden">
              <Image src={artist.image || "/placeholder.svg"} alt={artist.name} fill className="object-cover" />
              <div className="absolute top-4 right-4">
                {artist.available ? (
                  <Badge className="bg-green-500 text-white">Disponible</Badge>
                ) : (
                  <Badge variant="secondary">No disponible</Badge>
                )}
              </div>
              {artist.videoUrl && (
                <div className="absolute top-4 left-4">
                  <Button size="sm" className="rounded-full w-10 h-10 p-0">
                    <Play className="w-4 h-4 ml-0.5" />
                  </Button>
                </div>
              )}
            </div>

            {/* Basic Info */}
            <div className="space-y-4">
              <div>
                <div className="flex items-center gap-2 text-lg font-semibold mb-2">
                  <User className="w-5 h-5 text-primary" />
                  <span>{artist.age} años</span>
                </div>
              </div>

              <div className="flex items-center gap-2 text-muted-foreground">
                <Heart className="w-4 h-4" />
                <span>{artist.foundation}</span>
              </div>

              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="w-4 h-4" />
                <span>{artist.city}</span>
              </div>

              <div>
                <h3 className="font-semibold mb-2">Especialidades</h3>
                <div className="flex flex-wrap gap-2">
                  {artist.specialties.map((specialty, index) => (
                    <Badge key={index} variant="outline">
                      <Palette className="w-3 h-3 mr-1" />
                      {specialty}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Achievements */}
              {artist.achievements.length > 0 && (
                <div>
                  <h3 className="font-semibold mb-2 flex items-center gap-2">
                    <Award className="w-4 h-4" />
                    Logros
                  </h3>
                  <div className="space-y-1">
                    {artist.achievements.map((achievement, index) => (
                      <div key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Star className="w-3 h-3 text-yellow-500" />
                        <span>{achievement}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="space-y-3">
                <Button className="w-full" disabled={!artist.available}>
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Trabajar con {artist.name.split(" ")[0]}
                </Button>
                <Button variant="outline" className="w-full bg-transparent">
                  <Share2 className="w-4 h-4 mr-2" />
                  Compartir perfil
                </Button>
              </div>

              {!artist.available && (
                <p className="text-sm text-muted-foreground text-center">
                  {artist.name.split(" ")[0]} no está disponible actualmente para nuevos proyectos.
                </p>
              )}
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Biography */}
            <div>
              <h3 className="text-xl font-semibold mb-4">Biografía</h3>
              <p className="text-muted-foreground text-pretty leading-relaxed">{artist.bio}</p>
            </div>

            {/* Artist Story */}
            <div>
              <h3 className="text-xl font-semibold mb-4">Su historia</h3>
              <p className="text-muted-foreground text-pretty leading-relaxed">{artist.story}</p>
            </div>

            {/* Testimonial */}
            <div className="bg-card rounded-lg p-6 border border-border">
              <Quote className="w-8 h-8 text-primary mb-4" />
              <blockquote className="text-lg text-muted-foreground italic mb-4 text-pretty">
                "{artist.testimonial}"
              </blockquote>
              <cite className="text-sm font-medium">— {artist.name}</cite>
            </div>

            <Separator />

            {/* Artworks Gallery */}
            <div>
              <h3 className="text-xl font-semibold mb-6">Obras destacadas</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {artist.artworks.map((artwork) => (
                  <Card key={artwork.id} className="group cursor-pointer hover:shadow-md transition-all duration-300">
                    <div className="relative aspect-square overflow-hidden rounded-t-lg">
                      <Image
                        src={artwork.image || "/placeholder.svg"}
                        alt={artwork.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                    </div>
                    <CardContent className="p-4">
                      <h4 className="font-medium text-sm group-hover:text-primary transition-colors">
                        {artwork.title}
                      </h4>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {artist.artworks.length > 6 && (
                <div className="text-center mt-6">
                  <Button variant="outline">Ver todas las obras de {artist.name.split(" ")[0]}</Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
