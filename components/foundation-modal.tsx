"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Card, CardContent } from "@/components/ui/card"
import {
  Heart,
  MapPin,
  Users,
  Phone,
  Mail,
  Globe,
  Award,
  Target,
  Eye,
  Share2,
  Quote,
  Star,
  Palette,
} from "lucide-react"
import Image from "next/image"

interface Foundation {
  id: number
  name: string
  logo: string
  city: string
  region: string
  founded: number
  mission: string
  vision: string
  services: string[]
  artists: number
  programs: number
  yearsActive: number
  contact: {
    phone: string
    email: string
    website: string
    address: string
  }
  coordinates: { lat: number; lng: number }
  image: string
  testimonial: string
  director: string
  achievements: string[]
  featuredArtists: Array<{
    name: string
    specialty: string
  }>
}

interface FoundationModalProps {
  foundation: Foundation
  isOpen: boolean
  onClose: () => void
}

export function FoundationModal({ foundation, isOpen, onClose }: FoundationModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white rounded-lg p-2 shadow-md border">
              <Image
                src={foundation.logo || "/placeholder.svg"}
                alt={`${foundation.name} logo`}
                width={48}
                height={48}
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <DialogTitle className="text-3xl font-bold text-balance">{foundation.name}</DialogTitle>
              <div className="flex items-center gap-2 text-muted-foreground mt-1">
                <MapPin className="w-4 h-4" />
                <span>
                  {foundation.city}, {foundation.region}
                </span>
                <Badge variant="secondary" className="ml-2">
                  Desde {foundation.founded}
                </Badge>
              </div>
            </div>
          </div>
        </DialogHeader>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Foundation Info */}
          <div className="lg:col-span-1 space-y-6">
            {/* Hero Image */}
            <div className="relative aspect-video rounded-lg overflow-hidden">
              <Image src={foundation.image || "/placeholder.svg"} alt={foundation.name} fill className="object-cover" />
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-primary">{foundation.artists}</div>
                <div className="text-sm text-muted-foreground">Artistas</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-secondary">{foundation.programs}</div>
                <div className="text-sm text-muted-foreground">Programas</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-accent">{foundation.yearsActive}</div>
                <div className="text-sm text-muted-foreground">Años activos</div>
              </div>
            </div>

            {/* Contact Information */}
            <div>
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <Phone className="w-4 h-4" />
                Información de contacto
              </h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-muted-foreground" />
                  <span>{foundation.contact.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-muted-foreground" />
                  <span>{foundation.contact.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Globe className="w-4 h-4 text-muted-foreground" />
                  <span>{foundation.contact.website}</span>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-muted-foreground mt-0.5" />
                  <span>{foundation.contact.address}</span>
                </div>
              </div>
            </div>

            {/* Director */}
            <div>
              <h3 className="font-semibold mb-2">Director/a</h3>
              <p className="text-muted-foreground">{foundation.director}</p>
            </div>

            {/* Actions */}
            <div className="space-y-3">
              <Button className="w-full">
                <Heart className="w-4 h-4 mr-2" />
                Contactar fundación
              </Button>
              <Button variant="outline" className="w-full bg-transparent">
                <Share2 className="w-4 h-4 mr-2" />
                Compartir perfil
              </Button>
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Mission & Vision */}
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <Target className="w-5 h-5 text-primary" />
                  Misión
                </h3>
                <p className="text-muted-foreground text-pretty leading-relaxed">{foundation.mission}</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <Eye className="w-5 h-5 text-secondary" />
                  Visión
                </h3>
                <p className="text-muted-foreground text-pretty leading-relaxed">{foundation.vision}</p>
              </div>
            </div>

            <Separator />

            {/* Services */}
            <div>
              <h3 className="text-xl font-semibold mb-4">Servicios y programas</h3>
              <div className="grid md:grid-cols-2 gap-3">
                {foundation.services.map((service, index) => (
                  <div key={index} className="flex items-center gap-2 text-sm">
                    <div className="w-2 h-2 bg-primary rounded-full" />
                    <span>{service}</span>
                  </div>
                ))}
              </div>
            </div>

            <Separator />

            {/* Achievements */}
            <div>
              <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Award className="w-5 h-5 text-yellow-500" />
                Logros y reconocimientos
              </h3>
              <div className="space-y-2">
                {foundation.achievements.map((achievement, index) => (
                  <div key={index} className="flex items-center gap-2 text-sm">
                    <Star className="w-4 h-4 text-yellow-500" />
                    <span>{achievement}</span>
                  </div>
                ))}
              </div>
            </div>

            <Separator />

            {/* Featured Artists */}
            <div>
              <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Palette className="w-5 h-5 text-accent" />
                Artistas destacados
              </h3>
              <div className="grid md:grid-cols-3 gap-4">
                {foundation.featuredArtists.map((artist, index) => (
                  <Card key={index} className="text-center">
                    <CardContent className="p-4">
                      <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-2">
                        <Users className="w-6 h-6 text-accent" />
                      </div>
                      <h4 className="font-medium text-sm mb-1">{artist.name}</h4>
                      <p className="text-xs text-muted-foreground">{artist.specialty}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <Separator />

            {/* Testimonial */}
            <div className="bg-card rounded-lg p-6 border border-border">
              <Quote className="w-8 h-8 text-primary mb-4" />
              <blockquote className="text-lg text-muted-foreground italic mb-4 text-pretty">
                "{foundation.testimonial}"
              </blockquote>
              <cite className="text-sm font-medium">— {foundation.director}, Director/a</cite>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
