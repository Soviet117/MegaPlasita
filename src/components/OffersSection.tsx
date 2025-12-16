import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Star, Eye, Tag, Snowflake } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const featuredProducts = [
  {
    id: 1,
    name: "Taladro Profesional 20V",
    description: "Potente taladro inalámbrico con batería de litio",
    image:
      "https://images.unsplash.com/photo-1593307315564-c96172dc89dc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3dlciUyMGRyaWxsJTIwdG9vbHN8ZW58MXx8fHwxNzY1ODMyNDYzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.9,
    reviews: 156,
    category: "Ferretería",
    discount: 35,
    originalPrice: "$89.99",
    currentPrice: "$58.49",
  },
  {
    id: 2,
    name: "Set de Tomacorrientes Premium",
    description: "Pack de 6 tomacorrientes modernos y seguros",
    image:
      "https://images.unsplash.com/photo-1635335874521-7987db781153?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJpY2FsJTIwb3V0bGV0cyUyMHN3aXRjaGVzfGVufDF8fHx8MTc2NTg1MzcyNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.7,
    reviews: 89,
    category: "Ferretería",
    discount: 25,
    originalPrice: "$39.99",
    currentPrice: "$29.99",
  },
  {
    id: 3,
    name: "Caja de Herramientas Completa",
    description: "115 piezas para todo tipo de trabajos",
    image:
      "https://images.unsplash.com/photo-1672529276385-52e0cced88a4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0b29sYm94JTIwaGFyZHdhcmV8ZW58MXx8fHwxNzY1ODUzNzI2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.8,
    reviews: 124,
    category: "Ferretería",
    discount: 40,
    originalPrice: "$129.99",
    currentPrice: "$77.99",
  },
  {
    id: 4,
    name: "Set Escolar Premium 2024",
    description: "Todo lo necesario para el año escolar",
    image:
      "https://images.unsplash.com/photo-1611619899256-5e61d4c46df9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2hvb2wlMjBub3RlYm9va3MlMjBwZW5zfGVufDF8fHx8MTc2NTg1MzcyNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.9,
    reviews: 203,
    category: "Útiles Escolares",
    discount: 30,
    originalPrice: "$49.99",
    currentPrice: "$34.99",
  },
  {
    id: 5,
    name: "Mochila Escolar Ergonómica",
    description: "Diseño moderno con múltiples compartimentos",
    image:
      "https://images.unsplash.com/photo-1593643798898-d5cbbb6220b2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvcmZ1bCUyMGJhY2twYWNrfGVufDF8fHx8MTc2NTg1MzcyN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.8,
    reviews: 167,
    category: "Útiles Escolares",
    discount: 45,
    originalPrice: "$54.99",
    currentPrice: "$30.24",
  },
  {
    id: 6,
    name: "Kit de Arte Profesional",
    description: "Colores, pinceles y materiales de primera",
    image:
      "https://images.unsplash.com/photo-1676316063297-dcc07759e273?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnQlMjBzdXBwbGllcyUyMGNvbG9yZWR8ZW58MXx8fHwxNzY1ODUzNzI3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.7,
    reviews: 95,
    category: "Útiles Escolares",
    discount: 35,
    originalPrice: "$69.99",
    currentPrice: "$45.49",
  },
  {
    id: 7,
    name: "Peluche Oso Gigante Premium",
    description: "El regalo perfecto para ocasiones especiales",
    image:
      "https://images.unsplash.com/photo-1560128382-af550cccf1aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWRkeSUyMGJlYXIlMjBwbHVzaHxlbnwxfHx8fDE3NjU3ODE5MTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 5.0,
    reviews: 312,
    category: "Presentes",
    discount: 50,
    originalPrice: "$79.99",
    currentPrice: "$39.99",
  },
  {
    id: 8,
    name: "Caja de Regalo Romántica",
    description: "Presentación elegante para enamorados",
    image:
      "https://images.unsplash.com/photo-1610377507996-dcd4f0cfc125?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb21hbnRpYyUyMGdpZnQlMjBib3h8ZW58MXx8fHwxNzY1ODUzNzI4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.9,
    reviews: 234,
    category: "Presentes",
    discount: 30,
    originalPrice: "$29.99",
    currentPrice: "$20.99",
  },
  {
    id: 9,
    name: "Decoraciones Navideñas Love",
    description: "Set de corazones y adornos especiales",
    image:
      "https://images.unsplash.com/photo-1707035092279-df4f356cc292?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2YWxlbnRpbmUlMjBoZWFydHMlMjBkZWNvcmF0aW9ufGVufDF8fHx8MTc2NTg1MzcyOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.8,
    reviews: 178,
    category: "Presentes",
    discount: 40,
    originalPrice: "$24.99",
    currentPrice: "$14.99",
  },
];

export default function FeaturedSection() {
  return (
    <section
      id="destacados"
      className="py-20 bg-gradient-to-br from-red-50 via-white to-green-50 relative overflow-hidden"
    >
      {/* Christmas decoration */}
      <div className="absolute top-0 right-0 text-green-500 opacity-10">
        <Snowflake className="h-40 w-40" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-red-100 to-green-100 border border-red-200 mb-4">
            <Tag className="mr-2 h-5 w-5 text-red-600" />
            <span className="font-semibold text-red-700">
              Ofertas Especiales de Navidad
            </span>
            <Snowflake className="ml-2 h-5 w-5 text-green-600" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-red-600 to-green-600 bg-clip-text text-transparent">
            ¡Los Productos Más Buscados!
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Descuentos exclusivos en nuestros productos más vendidos. ¡Aproveche
            antes de que se agoten!
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProducts.map((product) => (
            <Card
              key={product.id}
              className="group cursor-pointer transition-all duration-500 hover:shadow-2xl hover:-translate-y-3 bg-white border-2 border-transparent hover:border-red-200"
            >
              <CardContent className="p-0">
                <div className="relative overflow-hidden rounded-t-lg">
                  <ImageWithFallback
                    src={product.image}
                    alt={product.name}
                    className="w-full h-52 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <Badge className="absolute top-3 left-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg">
                    {product.category}
                  </Badge>
                  <Badge className="absolute top-3 right-3 bg-gradient-to-r from-red-600 to-red-700 text-white shadow-lg font-bold">
                    -{product.discount}% OFF
                  </Badge>
                  <div className="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur-sm rounded-lg p-2 transform translate-y-20 group-hover:translate-y-0 transition-transform duration-500">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs text-gray-500 line-through">
                          {product.originalPrice}
                        </p>
                        <p className="text-lg font-bold text-red-600">
                          {product.currentPrice}
                        </p>
                      </div>
                      <Badge
                        variant="outline"
                        className="border-green-600 text-green-700"
                      >
                        ¡OFERTA!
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

                  <Button className="w-full bg-gradient-to-r from-red-600 to-green-600 hover:from-red-700 hover:to-green-700 shadow-md">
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
