import { Card } from "@/components/ui/card"
import { Quote, Star } from "lucide-react"

const testimonials = [
  {
    id: 1,
    name: "Dr. José Pérez",
    position: "Director Médico",
    institution: "UC Christus",
    image: "/placeholder-artist1.png",
    quote:
      "El arte de Art21 transformó completamente nuestra sala de espera pediátrica. Los niños llegan más tranquilos y los padres comentan constantemente sobre el ambiente acogedor. Además, saber que estamos apoyando la inclusión hace que el proyecto sea aún más significativo.",
    rating: 5,
  },
  {
    id: 2,
    name: "María González",
    position: "Jefa de Operaciones",
    institution: "Clínica Santa María",
    image: "/placeholder-artist2.png",
    quote:
      "Trabajar con Art21 fue una experiencia excepcional. El equipo entendió perfectamente nuestras necesidades y el resultado superó nuestras expectativas. Los pacientes de oncología ahora tienen un espacio más humano y esperanzador.",
    rating: 5,
  },
  {
    id: 3,
    name: "Sebastián Torres",
    position: "Artista",
    institution: "Fundación Incluir",
    image: "/placeholder-artist3.png",
    quote:
      "Art21 me dio la oportunidad de mostrar mi arte en lugares importantes. Ver mi trabajo en un hospital, ayudando a las personas a sentirse mejor, es el mejor regalo que he recibido. Me siento orgulloso y valorado.",
    rating: 5,
  },
]

export function Testimonials() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-balance mb-4">
            Lo que dicen nuestros clientes y artistas
          </h2>
          <p className="text-lg text-muted-foreground text-pretty max-w-2xl mx-auto">
            Testimonios reales de quienes han experimentado el impacto del arte inclusivo
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="p-6 relative">
              <Quote className="w-10 h-10 text-primary/20 absolute top-4 right-4" />

              <div className="flex items-center space-x-4 mb-4">
                <img
                  src={testimonial.image || "/placeholder.svg"}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-bold text-foreground">{testimonial.name}</h4>
                  <p className="text-sm text-muted-foreground">{testimonial.position}</p>
                  <p className="text-xs text-muted-foreground">{testimonial.institution}</p>
                </div>
              </div>

              <div className="flex mb-3">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>

              <p className="text-muted-foreground text-sm text-pretty leading-relaxed">"{testimonial.quote}"</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
