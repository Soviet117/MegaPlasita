import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { ArrowRight, Wrench, PenTool, Heart, Sparkles, Gift } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const categories = [
  {
    id: "ferreteria",
    title: "Ferretería",
    description: "Herramientas profesionales y materiales de construcción de primera calidad",
    icon: Wrench,
    image: "https://images.unsplash.com/photo-1745900435345-4ef41cf2c25e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXJkd2FyZSUyMHRvb2xzJTIwZHJpbGx8ZW58MXx8fHwxNzU4MjA4MzcyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    color: "from-orange-400 to-red-500",
    bgColor: "bg-orange-50 hover:bg-orange-100",
    discount: "30%"
  },
  {
    id: "utiles-escolares",
    title: "Útiles Escolares",
    description: "Todo lo necesario para el éxito académico de sus hijos",
    icon: PenTool,
    image: "https://images.unsplash.com/photo-1619971093968-55f4b6f7a683?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2hvb2wlMjBzdXBwbGllcyUyMGNvbG9yZnVsfGVufDF8fHx8MTc1ODExNTc3M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    color: "from-blue-400 to-cyan-500",
    bgColor: "bg-blue-50 hover:bg-blue-100",
    discount: "25%"
  },
  {
    id: "regalos",
    title: "Presentes",
    description: "Regalos únicos y especiales para momentos inolvidables",
    icon: Heart,
    image: "https://images.unsplash.com/photo-1708360459857-9563d80d3acb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXRlJTIwdGVkZHklMjBiZWFyJTIwZ2lmdHN8ZW58MXx8fHwxNzU4MjA4MzczfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    color: "from-pink-400 to-rose-500",
    bgColor: "bg-pink-50 hover:bg-pink-100",
    discount: "50%"
  },
  {
    id: "lo-de-moda",
    title: "Lo de Moda",
    description: "Las últimas tendencias en accesorios y productos modernos",
    icon: Sparkles,
    image: "https://images.unsplash.com/photo-1621973161229-aa0ccfe012bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmVuZHklMjBmYXNoaW9uJTIwYWNjZXNzb3JpZXN8ZW58MXx8fHwxNzU4MjA4Mzc0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    color: "from-purple-400 to-violet-500",
    bgColor: "bg-purple-50 hover:bg-purple-100",
    discount: "40%"
  }
];

export default function ProductCategories() {
  return (
    <section id="productos" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-red-100 to-green-100 border border-red-200 mb-4">
            <Gift className="mr-2 h-5 w-5 text-red-600" />
            <span className="font-semibold text-red-700">Categorías en Promoción</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-red-600 to-green-600 bg-clip-text text-transparent">
            Nuestras Categorías de Productos
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Explore nuestra amplia selección organizada por categorías. Calidad garantizada en cada producto.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => {
            const IconComponent = category.icon;
            return (
              <Card 
                key={category.id} 
                className={`group cursor-pointer transition-all duration-500 hover:shadow-2xl hover:-translate-y-3 ${category.bgColor} border-2 border-transparent hover:border-red-200`}
              >
                <CardContent className="p-0">
                  <div className="relative overflow-hidden rounded-t-lg">
                    <ImageWithFallback
                      src={category.image}
                      alt={category.title}
                      className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-tr ${category.color} opacity-20 group-hover:opacity-30 transition-opacity duration-500`} />
                    <div className="absolute top-4 right-4">
                      <div className={`p-2 rounded-full bg-white/90 backdrop-blur-sm shadow-lg`}>
                        <IconComponent className="h-5 w-5 text-gray-700" />
                      </div>
                    </div>
                    <div className="absolute top-4 left-4 bg-red-600 text-white px-3 py-1 rounded-full shadow-lg font-bold">
                      -{category.discount} OFF
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <h3 className="font-bold mb-2">{category.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      {category.description}
                    </p>
                    
                    <Button 
                      variant="ghost" 
                      className="w-full justify-between group/btn hover:bg-white/70 transition-all duration-300"
                    >
                      Explorar Categoría
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-2" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}