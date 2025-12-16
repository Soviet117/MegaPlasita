import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Star, Eye, Sparkles, Snowflake } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const products = [
  {
    id: 1,
    name: "Set de Tornillos y Tuercas",
    description: "Surtido completo de ferretería básica",
    image:
      "https://images.unsplash.com/photo-1625773084965-5ccf71e1df51?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXJkd2FyZSUyMHNjcmV3cyUyMG5haWxzfGVufDF8fHx8MTc2NTg1MzczMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.6,
    reviews: 142,
    category: "Ferretería",
    discount: 35,
    originalPrice: "$19.99",
    currentPrice: "$12.99",
  },
  {
    id: 2,
    name: "Kit de Pinceles Profesional",
    description: "Para pintura y acabados perfectos",
    image:
      "https://images.unsplash.com/photo-1588014328208-de6c5973a014?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYWludCUyMGJydXNoZXMlMjBzdXBwbGllc3xlbnwxfHx8fDE3NjU4NTM3MzF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.7,
    reviews: 98,
    category: "Ferretería",
    discount: 25,
    originalPrice: "$24.99",
    currentPrice: "$18.74",
  },
  {
    id: 3,
    name: "Cinta Métrica Premium 10m",
    description: "Resistente y precisa para construcción",
    image:
      "https://images.unsplash.com/photo-1595844730289-b248c919d6f9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWFzdXJpbmclMjB0YXBlJTIwY29uc3RydWN0aW9ufGVufDF8fHx8MTc2NTg1MzczMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.8,
    reviews: 156,
    category: "Ferretería",
    discount: 30,
    originalPrice: "$15.99",
    currentPrice: "$11.19",
  },
  {
    id: 4,
    name: "Calculadora Científica Digital",
    description: "Ideal para estudiantes universitarios",
    image:
      "https://images.unsplash.com/photo-1762319021727-c73a939c4f3b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYWxjdWxhdG9yJTIwc3RhdGlvbmVyeXxlbnwxfHx8fDE3NjU4NTM3MzF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.9,
    reviews: 224,
    category: "Útiles Escolares",
    discount: 40,
    originalPrice: "$34.99",
    currentPrice: "$20.99",
  },
  {
    id: 5,
    name: "Set de Tijeras Escolares",
    description: "Punta roma y ergonómicas",
    image:
      "https://images.unsplash.com/photo-1610490898684-6e3d5103a7bf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2lzc29ycyUyMG9mZmljZSUyMHN1cHBsaWVzfGVufDF8fHx8MTc2NTg1MzczMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.5,
    reviews: 87,
    category: "Útiles Escolares",
    discount: 20,
    originalPrice: "$12.99",
    currentPrice: "$10.39",
  },
  {
    id: 6,
    name: "Organizador de Escritorio",
    description: "Mantén todo en orden y a la mano",
    image:
      "https://images.unsplash.com/photo-1644463589256-02679b9c0767?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNrJTIwb3JnYW5pemVyfGVufDF8fHx8MTc2NTgyODU0NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.6,
    reviews: 134,
    category: "Útiles Escolares",
    discount: 35,
    originalPrice: "$18.99",
    currentPrice: "$12.34",
  },
  {
    id: 7,
    name: "Gafas de Sol Fashion",
    description: "Protección UV400 con estilo",
    image:
      "https://images.unsplash.com/photo-1764722755184-9863f7b11ab6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwc3VuZ2xhc3NlcyUyMGFjY2Vzc29yaWVzfGVufDF8fHx8MTc2NTg1MzcyOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.8,
    reviews: 201,
    category: "Lo de Moda",
    discount: 45,
    originalPrice: "$44.99",
    currentPrice: "$24.74",
  },
  {
    id: 8,
    name: "Collar de Tendencia",
    description: "Joyería moderna y elegante",
    image:
      "https://images.unsplash.com/photo-1761049293052-47731d0a304f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmVuZHklMjBqZXdlbHJ5JTIwbmVja2xhY2V8ZW58MXx8fHwxNzY1ODUzNzI5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.9,
    reviews: 267,
    category: "Lo de Moda",
    discount: 50,
    originalPrice: "$59.99",
    currentPrice: "$29.99",
  },
  {
    id: 9,
    name: "Reloj de Pulsera Elegante",
    description: "Diseño moderno y resistente al agua",
    image:
      "https://images.unsplash.com/photo-1704961211864-b20364cade61?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHlsaXNoJTIwd2F0Y2glMjB3cmlzdHdhdGNofGVufDF8fHx8MTc2NTg1MzczMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 5.0,
    reviews: 312,
    category: "Lo de Moda",
    discount: 40,
    originalPrice: "$89.99",
    currentPrice: "$53.99",
  },
];

export default function ProductsSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-green-50 via-white to-red-50 relative overflow-hidden">
      {/* Christmas decoration */}
      <div className="absolute bottom-0 left-0 text-red-500 opacity-10">
        <Snowflake className="h-40 w-40" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-green-100 to-red-100 border border-green-200 mb-4">
            <Sparkles className="mr-2 h-5 w-5 text-green-600" />
            <span className="font-semibold text-green-700">
              Más Productos en Oferta
            </span>
            <Snowflake className="ml-2 h-5 w-5 text-red-600" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-green-600 to-red-600 bg-clip-text text-transparent">
            Descubra Más Ofertas Increíbles
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Productos seleccionados con descuentos especiales para esta
            temporada navideña.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <Card
              key={product.id}
              className="group cursor-pointer transition-all duration-500 hover:shadow-2xl hover:-translate-y-3 bg-white border-2 border-transparent hover:border-green-200"
            >
              <CardContent className="p-0">
                <div className="relative overflow-hidden rounded-t-lg">
                  <ImageWithFallback
                    src={product.image}
                    alt={product.name}
                    className="w-full h-52 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <Badge className="absolute top-3 left-3 bg-gradient-to-r from-purple-600 to-purple-700 text-white shadow-lg">
                    {product.category}
                  </Badge>
                  <Badge className="absolute top-3 right-3 bg-gradient-to-r from-green-600 to-green-700 text-white shadow-lg font-bold">
                    -{product.discount}% OFF
                  </Badge>
                  <div className="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur-sm rounded-lg p-2 transform translate-y-20 group-hover:translate-y-0 transition-transform duration-500">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs text-gray-500 line-through">
                          {product.originalPrice}
                        </p>
                        <p className="text-lg font-bold text-green-600">
                          {product.currentPrice}
                        </p>
                      </div>
                      <Badge
                        variant="outline"
                        className="border-red-600 text-red-700"
                      >
                        ¡AHORRO!
                      </Badge>
                    </div>
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="font-bold mb-2 line-clamp-1">
                    {product.name}
                  </h3>

                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                    {product.description}
                  </p>

                  <div className="flex items-center mb-4">
                    <div className="flex items-center">
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      <span className="ml-1 font-semibold">
                        {product.rating}
                      </span>
                    </div>
                  </div>

                  <Button className="w-full bg-gradient-to-r from-green-600 to-red-600 hover:from-green-700 hover:to-red-700 shadow-md">
                    <Eye className="h-4 w-4 mr-2" />
                    Ver en Tienda
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
