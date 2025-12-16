import { Button } from "./ui/button";
import { ShoppingBag, Star, Gift, Snowflake } from "lucide-react";

export default function HeroSection() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="inicio"
      className="relative bg-gradient-to-br from-red-50 via-white to-green-50 py-20 overflow-hidden"
    >
      {/* Christmas decorations */}
      <div className="absolute top-10 left-10 text-red-500 opacity-20">
        <Snowflake className="h-20 w-20 animate-pulse" />
      </div>
      <div className="absolute bottom-10 right-10 text-green-500 opacity-20">
        <Gift className="h-24 w-24 animate-pulse" />
      </div>
      <div className="absolute top-1/2 right-1/4 text-red-400 opacity-10">
        <Snowflake className="h-16 w-16" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-red-100 to-green-100 mb-6 border border-red-200">
            <Gift className="h-5 w-5 text-red-600 mr-2" />
            <span className="font-semibold text-red-700">
              Promoción Navideña - Hasta 25% OFF
            </span>
            <Snowflake className="h-5 w-5 text-green-600 ml-2" />
          </div>

          <div className="flex justify-center items-center space-x-1 mb-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
            ))}
            <span className="ml-2 text-sm text-muted-foreground">
              Más de 1000 clientes satisfechos
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-red-600 via-green-600 to-red-600 bg-clip-text text-transparent">
            Bienvenidos a Mega Plasita
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Su tienda de confianza con la mayor variedad de productos. Desde
            herramientas profesionales hasta regalos especiales, encuentre todo
            lo que necesita con los mejores precios.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              size="lg"
              className="bg-gradient-to-r from-red-600 to-green-600 hover:from-red-700 hover:to-green-700 shadow-lg"
              onClick={() => scrollToSection("productos")}
            >
              <ShoppingBag className="h-5 w-5 mr-2" />
              Explorar Ofertas Navideñas
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-red-300 hover:bg-red-50"
              onClick={() => scrollToSection("contacto")}
            >
              <Gift className="h-5 w-5 mr-2" />
              Ubicación de Tienda
            </Button>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-4 bg-white/50 rounded-lg border border-red-100">
              <div className="text-3xl font-bold bg-gradient-to-r from-red-600 to-green-600 bg-clip-text text-transparent mb-2">
                500+
              </div>
              <div className="text-muted-foreground">Productos en Oferta</div>
            </div>
            <div className="p-4 bg-white/50 rounded-lg border border-green-100">
              <div className="text-3xl font-bold bg-gradient-to-r from-red-600 to-green-600 bg-clip-text text-transparent mb-2">
                15+ Años
              </div>
              <div className="text-muted-foreground">
                Sirviendo a la Comunidad
              </div>
            </div>
            <div className="p-4 bg-white/50 rounded-lg border border-red-100">
              <div className="text-3xl font-bold bg-gradient-to-r from-red-600 to-green-600 bg-clip-text text-transparent mb-2">
                1000+
              </div>
              <div className="text-muted-foreground">Clientes Satisfechos</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
