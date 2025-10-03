"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Play, Heart, Users, Building2, Sparkles } from "lucide-react"
import { useRouter } from "next/navigation"
import Image from "next/image"

export function HeroSection() {
  const router = useRouter()

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-card to-muted" />

      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-secondary/20 rounded-full blur-xl" />
      <div className="absolute bottom-20 right-10 w-32 h-32 bg-primary/20 rounded-full blur-xl" />
      <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-accent/20 rounded-full blur-lg" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center px-4 py-2 bg-secondary/10 rounded-full text-secondary-foreground mb-6">
              <Sparkles className="w-4 h-4 mr-2" />
              <span className="text-sm font-medium">Empresa B con propósito social</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-balance mb-6">
              Arte inclusivo que crea <span className="text-primary">experiencias de bienestar</span> en espacios de
              salud
            </h1>

            <p className="text-lg sm:text-xl text-muted-foreground text-pretty mb-8 max-w-2xl">
              Transformamos espacios de salud en ambientes terapéuticos a través de arte inclusivo, mejorando la
              experiencia del paciente mientras generamos impacto social real.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
                onClick={() => router.push("/configurador")}
              >
                Transforma tu espacio ahora
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
                onClick={() => router.push("/casos-exito")}
              >
                <Play className="w-5 h-5 mr-2" />
                Ver casos de éxito
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 text-center lg:text-left">
              <div>
                <div className="flex items-center justify-center lg:justify-start mb-2">
                  <Users className="w-5 h-5 text-primary mr-2" />
                  <span className="text-2xl font-bold text-foreground">50+</span>
                </div>
                <p className="text-sm text-muted-foreground">Artistas beneficiados</p>
              </div>
              <div>
                <div className="flex items-center justify-center lg:justify-start mb-2">
                  <Building2 className="w-5 h-5 text-primary mr-2" />
                  <span className="text-2xl font-bold text-foreground">200+</span>
                </div>
                <p className="text-sm text-muted-foreground">Espacios transformados</p>
              </div>
              <div>
                <div className="flex items-center justify-center lg:justify-start mb-2">
                  <Heart className="w-5 h-5 text-primary mr-2" />
                  <span className="text-2xl font-bold text-foreground">60%</span>
                </div>
                <p className="text-sm text-muted-foreground">Utilidades a fundaciones</p>
              </div>
            </div>
          </div>

          {/* Visual */}
          <div className="relative">
            <div className="relative w-full h-96 lg:h-[500px] rounded-2xl overflow-hidden bg-gradient-to-br from-secondary/20 to-primary/20">
              <Image
                src="/modern-hospital-hall-decorated-with-vibrant-colorf.jpg"
                alt="Hall de hospital decorado con mural colorido de arte inclusivo"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>

            {/* Floating cards */}
            <div className="absolute -top-4 -left-4 bg-card border border-border rounded-lg p-4 shadow-lg">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full" />
                <span className="text-sm font-medium">Impacto positivo</span>
              </div>
            </div>

            <div className="absolute -bottom-4 -right-4 bg-card border border-border rounded-lg p-4 shadow-lg">
              <div className="flex items-center space-x-2">
                <Heart className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium">Arte auténtico</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
