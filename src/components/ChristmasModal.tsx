import { useEffect, useState } from "react";
import { X, Gift, Snowflake, Sparkles } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "./ui/dialog";
import { Button } from "./ui/button";

export default function ChristmasModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // Mostrar el modal después de 500ms
    const timer = setTimeout(() => {
      setOpen(true);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-md bg-gradient-to-br from-red-50 via-white to-green-50 border-2 border-red-200">
        <button
          onClick={() => setOpen(false)}
          className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground"
        >
          <X className="h-4 w-4" />
          <span className="sr-only">Cerrar</span>
        </button>

        <DialogHeader className="text-center space-y-3 pt-4">
          <div className="flex justify-center items-center gap-2 text-red-600">
            <Snowflake
              className="h-8 w-8 animate-spin"
              style={{ animationDuration: "10s" }}
            />
            <Gift className="h-10 w-10" />
            <Snowflake
              className="h-8 w-8 animate-spin"
              style={{ animationDuration: "10s" }}
            />
          </div>

          <DialogTitle className="text-2xl md:text-3xl text-red-700">
            🎄 ¡Promoción Navideña! 🎅
          </DialogTitle>

          <DialogDescription className="text-base md:text-lg text-gray-700 space-y-4">
            <div className="bg-white/70 rounded-lg p-4 border border-red-200">
              <p className="flex items-center justify-center gap-2 mb-2">
                <Sparkles className="h-5 w-5 text-yellow-500" />
                <span className="font-semibold text-red-700">
                  Descuentos de hasta 25%
                </span>
                <Sparkles className="h-5 w-5 text-yellow-500" />
              </p>
              <p className="text-sm text-gray-600">
                En productos seleccionados de todas nuestras categorías
              </p>
            </div>

            <div className="space-y-2 text-sm">
              <p className="flex items-center gap-2">
                <span className="text-green-600">✓</span>
                <span>Ferretería con precios especiales</span>
              </p>
              <p className="flex items-center gap-2">
                <span className="text-green-600">✓</span>
                <span>Útiles escolares en oferta</span>
              </p>
              <p className="flex items-center gap-2">
                <span className="text-green-600">✓</span>
                <span>Regalos perfectos para estas fiestas</span>
              </p>
              <p className="flex items-center gap-2">
                <span className="text-green-600">✓</span>
                <span>Productos de moda con descuentos increíbles</span>
              </p>
            </div>

            <p className="text-red-600 font-semibold mt-4">
              ¡Promoción válida hasta fin de año!
            </p>
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-3 mt-4">
          <Button
            onClick={() => setOpen(false)}
            className="bg-gradient-to-r from-red-600 to-green-600 hover:from-red-700 hover:to-green-700 text-white"
          >
            <Gift className="mr-2 h-4 w-4" />
            ¡Ver Ofertas Navideñas!
          </Button>
          <Button
            variant="outline"
            onClick={() => setOpen(false)}
            className="border-red-300 hover:bg-red-50"
          >
            Cerrar
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
