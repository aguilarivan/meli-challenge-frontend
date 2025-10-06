import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { AlertCircle } from "lucide-react"

export default function NotFound() {
  const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:8080"

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b bg-[#FFE600] shadow-sm">
        <div className="container mx-auto flex h-14 items-center justify-between px-4">
          <div className="flex items-center gap-8">
            <h1 className="text-xl font-bold text-foreground">Mercado Libre Copy</h1>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        <Card className="mx-auto max-w-2xl p-8">
          <div className="flex flex-col items-center text-center">
            <AlertCircle className="mb-4 h-16 w-16 text-destructive" />
            <h2 className="mb-2 text-2xl font-semibold text-foreground">Producto no encontrado</h2>
            <p className="mb-4 text-muted-foreground">
              No pudimos encontrar el producto que estás buscando. Esto puede deberse a que el backend no está
              disponible.
            </p>

            <div className="mt-4 w-full space-y-4">
              <div className="rounded-lg bg-muted p-4 text-left">
                <p className="mb-2 text-sm font-medium text-foreground">Verifica que tu backend esté corriendo:</p>
                <p className="text-xs text-muted-foreground">
                  URL del backend:{" "}
                  <code className="rounded bg-background px-1 py-0.5 font-mono">{backendUrl}/api/v1/items/ID</code>
                </p>
              </div>

              <div className="rounded-lg border border-border p-4 text-left">
                <p className="mb-2 text-sm font-medium text-foreground">Para configurar una URL diferente:</p>
                <ol className="list-inside list-decimal space-y-1 text-xs text-muted-foreground">
                  <li>Haz clic en el ícono de engranaje (⚙️) arriba a la derecha</li>
                  <li>Selecciona "Environment Variables"</li>
                  <li>
                    Agrega <code className="rounded bg-muted px-1 py-0.5 font-mono">NEXT_PUBLIC_BACKEND_URL</code>
                  </li>
                  <li>Ingresa la URL de tu backend (ej: http://localhost:8080)</li>
                </ol>
              </div>

              <Button asChild className="mt-6">
                <Link href="/">Volver al inicio</Link>
              </Button>
            </div>
          </div>
        </Card>
      </main>
    </div>
  )
}
