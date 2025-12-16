import { ShoppingBag, Snowflake } from "lucide-react";
import { Button } from "./ui/button";

export default function Header() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-gradient-to-r from-red-50 via-white to-green-50 backdrop-blur supports-[backdrop-filter]:bg-white/90 shadow-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center space-x-8">
          <div className="flex items-center space-x-2">
            <div className="relative">
              <ShoppingBag className="h-8 w-8 text-red-600" />
              <Snowflake className="h-3 w-3 text-green-600 absolute -top-1 -right-1" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-red-600 to-green-600 bg-clip-text text-transparent">
              Mega Plasita
            </span>
          </div>
          
          <nav className="hidden md:flex items-center space-x-6">
            <button 
              onClick={() => scrollToSection('inicio')} 
              className="hover:text-red-600 transition-colors duration-300"
            >
              Inicio
            </button>
            <button 
              onClick={() => scrollToSection('nosotros')} 
              className="hover:text-red-600 transition-colors duration-300"
            >
              Nosotros
            </button>
            <button 
              onClick={() => scrollToSection('productos')} 
              className="hover:text-red-600 transition-colors duration-300"
            >
              Nuestros Productos
            </button>
            <button 
              onClick={() => scrollToSection('destacados')} 
              className="hover:text-red-600 transition-colors duration-300"
            >
              Ofertas
            </button>
            <button 
              onClick={() => scrollToSection('contacto')} 
              className="hover:text-red-600 transition-colors duration-300"
            >
              Contacto
            </button>
          </nav>
        </div>

        <div className="flex items-center space-x-4">
          <Button className="bg-gradient-to-r from-red-600 to-green-600 hover:from-red-700 hover:to-green-700 shadow-md">
            <ShoppingBag className="h-4 w-4 mr-2" />
            Visítanos
          </Button>
        </div>
      </div>
    </header>
  );
}