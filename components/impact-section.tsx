import { Card, CardContent } from "@/components/ui/card"
import { Quote } from "lucide-react"

const testimonials = [
  {
    quote:
      "El arte de nuestros pacientes ha transformado completamente el ambiente de nuestro hospital. Los niveles de estrés han disminuido notablemente.",
    author: "Dr. María González",
    role: "Directora Médica",
    company: "Hospital San José",
  },
  {
    quote:
      "Implementar estas obras en nuestras oficinas ha mejorado significativamente el bienestar de nuestros empleados y reforzado nuestros valores de inclusión.",
    author: "Carlos Ruiz",
    role: "Director de RRHH",
    company: "TechCorp Solutions",
  },
  {
    quote:
      "Ver el talento de nuestros artistas reconocido en espacios corporativos es increíblemente gratificante. Es inclusión real en acción.",
    author: "Ana Martínez",
    role: "Coordinadora",
    company: "Fundación Esperanza",
  },
]

export function ImpactSection() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-balance mb-4">El impacto que generamos</h2>
          <p className="text-lg text-muted-foreground text-pretty max-w-2xl mx-auto">
            Testimonios reales de quienes han experimentado la transformación
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="relative group hover:shadow-lg transition-all duration-300">
              <CardContent className="p-6">
                <Quote className="w-8 h-8 text-primary mb-4" />
                <blockquote className="text-muted-foreground mb-6 text-pretty">"{testimonial.quote}"</blockquote>
                <div className="border-t border-border pt-4">
                  <div className="font-semibold text-foreground">{testimonial.author}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                  <div className="text-sm text-primary font-medium">{testimonial.company}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Impact metrics */}
        <div className="bg-card rounded-2xl p-8 border border-border">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-primary mb-2">95%</div>
              <div className="text-sm text-muted-foreground">Mejora en bienestar reportado</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-secondary mb-2">80%</div>
              <div className="text-sm text-muted-foreground">Reducción de estrés laboral</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-accent mb-2">90%</div>
              <div className="text-sm text-muted-foreground">Satisfacción del cliente</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-chart-2 mb-2">100%</div>
              <div className="text-sm text-muted-foreground">Proyectos exitosos</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
