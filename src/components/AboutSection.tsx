import { Card, CardContent } from "./ui/card";
import { Shield, Truck, Clock, Users, Gift } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Calidad Garantizada",
    description: "Todos nuestros productos cumplen con estándares de calidad certificados"
  },
  {
    icon: Truck,
    title: "Servicio de Entrega",
    description: "Coordinamos entregas rápidas y seguras a domicilio"
  },
  {
    icon: Clock,
    title: "Atención Profesional",
    description: "Personal capacitado listo para asesorarlo en todo momento"
  },
  {
    icon: Users,
    title: "15+ Años de Experiencia",
    description: "Más de una década sirviendo a la comunidad con excelencia"
  }
];

export default function AboutSection() {
  return (
    <section id="nosotros" className="py-20 bg-gradient-to-br from-white via-green-50 to-red-50 relative overflow-hidden">
      {/* Christmas decoration */}
      <div className="absolute top-1/2 left-0 text-green-500 opacity-10">
        <Gift className="h-32 w-32" />
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-red-100 to-green-100 border border-red-200 mb-6">
              <span className="font-semibold text-red-700">Nuestra Historia</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-red-600 to-green-600 bg-clip-text text-transparent">
              ¿Por qué elegir Mega Plasita?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Desde nuestros inicios, Mega Plasita se ha consolidado como la tienda de confianza 
              para miles de familias. Nos especializamos en ofrecer la mayor variedad de productos 
              de alta calidad con precios competitivos y un servicio excepcional.
            </p>
            <p className="text-lg text-muted-foreground mb-8">
              Ya sea que necesite herramientas profesionales para su hogar, útiles escolares completos, 
              un regalo especial para ocasiones importantes, o los accesorios de moda más actuales, 
              en Mega Plasita encontrará todo lo que busca en un solo lugar.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <Card key={index} className="hover:shadow-xl transition-all duration-500 hover:-translate-y-2 border-2 border-transparent hover:border-red-200 bg-white">
                  <CardContent className="p-6 text-center">
                    <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-r from-red-100 to-green-100 mb-4">
                      <IconComponent className="h-7 w-7 text-red-600" />
                    </div>
                    <h3 className="font-bold mb-2">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}