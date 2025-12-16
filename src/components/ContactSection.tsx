import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import {
  MapPin,
  Phone,
  Clock,
  Mail,
  MessageCircle,
  Snowflake,
} from "lucide-react";

export default function ContactSection() {
  return (
    <section
      id="contacto"
      className="py-20 bg-gradient-to-br from-red-50 via-white to-green-50 relative overflow-hidden"
    >
      {/* Christmas decorations */}
      <div className="absolute top-10 right-10 text-red-500 opacity-10">
        <Snowflake className="h-32 w-32" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-red-100 to-green-100 border border-red-200 mb-4">
            <span className="font-semibold text-red-700">Visítenos</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-red-600 to-green-600 bg-clip-text text-transparent">
            ¡Lo Esperamos en Nuestra Tienda!
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Nuestro equipo profesional está listo para atenderle y ayudarle a
            encontrar exactamente lo que necesita con la mejor calidad y precio.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-6">
            <Card className="hover:shadow-xl transition-all duration-500 hover:-translate-y-2 border-2 border-transparent hover:border-red-200">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="p-3 rounded-full bg-gradient-to-r from-red-100 to-red-200">
                    <MapPin className="h-6 w-6 text-red-600" />
                  </div>
                  <div>
                    <h3 className="font-bold mb-2">Nuestra Ubicación</h3>
                    <p className="text-muted-foreground">
                      Av. Cajamarca Sur, En hotel Monte Verde
                      <br />
                      Rioja, Nueva Cajamarca 22846
                    </p>
                    <Button
                      variant="link"
                      className="p-0 h-auto mt-2 text-red-600 hover:text-red-700"
                      onClick={() =>
                        window.open(
                          "https://www.google.com/maps/search/?api=1&query=5°56'41.1\"S,77°18'19.5\"W",
                          "_blank"
                        )
                      }
                    >
                      Ver en Google Maps →
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-all duration-500 hover:-translate-y-2 border-2 border-transparent hover:border-green-200">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="p-3 rounded-full bg-gradient-to-r from-green-100 to-green-200">
                    <Phone className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-bold mb-2">Contáctenos por Teléfono</h3>
                    <p className="text-muted-foreground mb-2 font-semibold">
                      +51 994 604 657
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Llámenos para consultas, apartados y asesoría profesional
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-all duration-500 hover:-translate-y-2 border-2 border-transparent hover:border-yellow-200">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="p-3 rounded-full bg-gradient-to-r from-yellow-100 to-yellow-200">
                    <Clock className="h-6 w-6 text-yellow-600" />
                  </div>
                  <div>
                    <h3 className="font-bold mb-2">Horario de Atención</h3>
                    <div className="space-y-1 text-muted-foreground">
                      <p className="font-semibold">
                        Lunes - Sábado: 6:00 AM - 8:00 PM
                      </p>
                      <p className="font-semibold">
                        Domingo: 6:00 AM - 10:00 PM
                      </p>
                      <p className="text-sm mt-2 text-red-600 font-semibold">
                        🎄 Horario extendido en temporada navideña
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-all duration-500 hover:-translate-y-2 border-2 border-transparent hover:border-purple-200">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="p-3 rounded-full bg-gradient-to-r from-purple-100 to-purple-200">
                    <Mail className="h-6 w-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-bold mb-2">Correo Electrónico</h3>
                    <p className="text-muted-foreground mb-2 font-semibold">
                      info@megaplasita.com
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Escríbanos para consultas generales y cotizaciones
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="flex flex-col justify-center">
            <div className="text-center space-y-6">
              <div className="text-6xl mb-4">🎄🏪🎁</div>
              <h3 className="text-2xl font-bold">¿Listo para Visitarnos?</h3>
              <p className="text-lg text-muted-foreground">
                Nuestro equipo experto lo atenderá con profesionalismo y
                dedicación. ¡Le garantizamos la mejor experiencia de compra y
                los mejores precios del mercado!
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 shadow-lg"
                  onClick={() =>
                    window.open("https://wa.me/51944604657", "_blank")
                  }
                >
                  <MessageCircle className="h-5 w-5 mr-2" />
                  WhatsApp
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-red-300 hover:bg-red-50"
                >
                  <Phone className="h-5 w-5 mr-2" />
                  Llamar Ahora
                </Button>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-lg border-2 border-red-100">
                <h4 className="font-bold mb-3 text-red-700">
                  🎁 Beneficios de Visitarnos:
                </h4>
                <ul className="text-sm text-muted-foreground space-y-2 text-left">
                  <li>✓ Asesoría personalizada y profesional</li>
                  <li>✓ Descuentos especiales en compras al por mayor</li>
                  <li>✓ Productos especiales disponibles bajo pedido</li>
                  <li>✓ Servicio de entrega a domicilio coordinado</li>
                  <li>✓ Garantía de calidad en todos nuestros productos</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
