"use client"

import type React from "react"

import { useState } from "react"
import { useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { CheckCircle2, Download, Mail, Phone, Calendar, User, Building2 } from "lucide-react"

const SAMPLE_DESIGNS = [
  {
    id: 1,
    name: "Naturaleza Vibrante",
    artist: "María José",
    image: "/placeholder-ffq92.png",
  },
  {
    id: 2,
    name: "Geometría Armónica",
    artist: "Sebastián",
    image: "/placeholder-gjhps.png",
  },
  {
    id: 3,
    name: "Abstracto Expresivo",
    artist: "Valentina",
    image: "/placeholder-xurt3.png",
  },
]

export function ProjectConfirmation() {
  const searchParams = useSearchParams()
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    position: "",
    institution: "",
    email: "",
    phone: "",
    preferredDate: "",
    comments: "",
  })

  const designId = searchParams.get("designId")
  const spaceType = searchParams.get("spaceType")
  const width = searchParams.get("width")
  const height = searchParams.get("height")
  const depth = searchParams.get("depth")
  const artworkCount = searchParams.get("artworkCount")
  const totalPrice = searchParams.get("totalPrice")
  const artistsBenefited = searchParams.get("artistsBenefited")

  const selectedDesign = SAMPLE_DESIGNS.find((d) => d.id === Number.parseInt(designId || "1"))

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] Form submitted:", formData)
    console.log("[v0] Project details:", {
      designId,
      spaceType,
      dimensions: `${width}x${height}x${depth}`,
      artworkCount,
      totalPrice,
      artistsBenefited,
    })
    setIsSubmitted(true)
  }

  const handleDownloadPDF = () => {
    console.log("[v0] Downloading PDF proposal")
    alert("En un proyecto real, aquí se descargaría un PDF con la propuesta completa")
  }

  if (isSubmitted) {
    return (
      <div className="container mx-auto px-4 py-12 max-w-3xl">
        <Card className="p-12 text-center">
          <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-12 h-12 text-green-600" />
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-4">¡Solicitud enviada con éxito!</h1>
          <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
            Gracias por tu interés en Art21. Un ejecutivo de nuestro equipo se contactará contigo dentro de las próximas
            24 horas para coordinar los siguientes pasos.
          </p>

          <div className="bg-muted rounded-lg p-6 mb-8 text-left max-w-xl mx-auto">
            <h3 className="font-bold text-foreground mb-4">Resumen de tu solicitud</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Diseño:</span>
                <span className="font-medium text-foreground">{selectedDesign?.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Espacio:</span>
                <span className="font-medium text-foreground capitalize">{spaceType?.replace("-", " ")}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Inversión estimada:</span>
                <span className="font-medium text-primary">${Number.parseInt(totalPrice || "0").toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Artistas beneficiados:</span>
                <span className="font-medium text-green-600">{artistsBenefited}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" onClick={handleDownloadPDF} variant="outline">
              <Download className="w-5 h-5 mr-2" />
              Descargar propuesta PDF
            </Button>
            <Button size="lg" onClick={() => (window.location.href = "/")} className="bg-primary hover:bg-primary/90">
              Volver al inicio
            </Button>
          </div>

          <div className="mt-8 pt-8 border-t border-border">
            <p className="text-sm text-muted-foreground mb-2">¿Tienes preguntas?</p>
            <div className="flex items-center justify-center space-x-6 text-sm">
              <a href="mailto:contacto@art21.com" className="flex items-center text-primary hover:underline">
                <Mail className="w-4 h-4 mr-1" />
                contacto@art21.com
              </a>
              <a href="tel:+56912345678" className="flex items-center text-primary hover:underline">
                <Phone className="w-4 h-4 mr-1" />
                +56 9 1234 5678
              </a>
            </div>
          </div>
        </Card>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-foreground mb-4">Confirma tu solicitud de proyecto</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Completa tus datos para que nuestro equipo pueda contactarte y coordinar la instalación
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Contact Form */}
        <div className="lg:col-span-2">
          <Card className="p-8">
            <h2 className="text-2xl font-bold text-foreground mb-6">Información de contacto</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="name" className="text-base font-semibold flex items-center">
                    <User className="w-4 h-4 mr-2" />
                    Nombre completo *
                  </Label>
                  <Input
                    id="name"
                    required
                    placeholder="José Pérez"
                    value={formData.name}
                    onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label htmlFor="position" className="text-base font-semibold">
                    Cargo *
                  </Label>
                  <Input
                    id="position"
                    required
                    placeholder="Jefe de Operaciones"
                    value={formData.position}
                    onChange={(e) => setFormData((prev) => ({ ...prev, position: e.target.value }))}
                    className="mt-2"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="institution" className="text-base font-semibold flex items-center">
                  <Building2 className="w-4 h-4 mr-2" />
                  Institución *
                </Label>
                <Input
                  id="institution"
                  required
                  placeholder="Clínica UC Christus"
                  value={formData.institution}
                  onChange={(e) => setFormData((prev) => ({ ...prev, institution: e.target.value }))}
                  className="mt-2"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="email" className="text-base font-semibold flex items-center">
                    <Mail className="w-4 h-4 mr-2" />
                    Email *
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    required
                    placeholder="jose.perez@clinica.cl"
                    value={formData.email}
                    onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label htmlFor="phone" className="text-base font-semibold flex items-center">
                    <Phone className="w-4 h-4 mr-2" />
                    Teléfono *
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    required
                    placeholder="+56 9 1234 5678"
                    value={formData.phone}
                    onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
                    className="mt-2"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="preferredDate" className="text-base font-semibold flex items-center">
                  <Calendar className="w-4 h-4 mr-2" />
                  Fecha preferida de instalación
                </Label>
                <Input
                  id="preferredDate"
                  type="date"
                  value={formData.preferredDate}
                  onChange={(e) => setFormData((prev) => ({ ...prev, preferredDate: e.target.value }))}
                  className="mt-2"
                />
              </div>

              <div>
                <Label htmlFor="comments" className="text-base font-semibold">
                  Comentarios adicionales
                </Label>
                <Textarea
                  id="comments"
                  placeholder="Cualquier información adicional que quieras compartir..."
                  value={formData.comments}
                  onChange={(e) => setFormData((prev) => ({ ...prev, comments: e.target.value }))}
                  className="mt-2 min-h-[120px]"
                />
              </div>

              <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary/90">
                Enviar solicitud
              </Button>

              <p className="text-sm text-center text-muted-foreground">
                Al enviar este formulario, aceptas que Art21 se contacte contigo para coordinar el proyecto
              </p>
            </form>
          </Card>
        </div>

        {/* Project Summary */}
        <div className="space-y-6">
          <Card className="p-6">
            <h3 className="text-xl font-bold text-foreground mb-4">Resumen del proyecto</h3>

            {selectedDesign && (
              <div className="mb-6">
                <img
                  src={selectedDesign.image || "/placeholder.svg"}
                  alt={selectedDesign.name}
                  className="w-full h-40 object-cover rounded-lg mb-3"
                />
                <h4 className="font-bold text-foreground">{selectedDesign.name}</h4>
                <p className="text-sm text-muted-foreground">Por {selectedDesign.artist}</p>
              </div>
            )}

            <div className="space-y-3 text-sm mb-6">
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
            </div>

            <div className="border-t border-border pt-4 mb-4">
              <div className="flex justify-between items-center mb-4">
                <span className="font-bold text-foreground">Inversión estimada:</span>
                <span className="text-2xl font-bold text-primary">
                  ${Number.parseInt(totalPrice || "0").toLocaleString()}
                </span>
              </div>
            </div>

            <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-4">
              <p className="text-sm font-semibold text-foreground mb-1">Impacto social</p>
              <p className="text-sm text-muted-foreground">
                Beneficiarás a <span className="font-bold text-green-600">{artistsBenefited} artistas</span>
              </p>
            </div>
          </Card>

          <Card className="p-6 bg-primary/5 border-primary/20">
            <h4 className="font-bold text-foreground mb-3">¿Qué sigue?</h4>
            <ol className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start">
                <span className="font-bold text-primary mr-2">1.</span>
                <span>Recibirás confirmación por email</span>
              </li>
              <li className="flex items-start">
                <span className="font-bold text-primary mr-2">2.</span>
                <span>Un ejecutivo te contactará en 24 horas</span>
              </li>
              <li className="flex items-start">
                <span className="font-bold text-primary mr-2">3.</span>
                <span>Coordinaremos visita técnica</span>
              </li>
              <li className="flex items-start">
                <span className="font-bold text-primary mr-2">4.</span>
                <span>Instalación profesional del arte</span>
              </li>
            </ol>
          </Card>
        </div>
      </div>
    </div>
  )
}
