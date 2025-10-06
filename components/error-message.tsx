import { Card } from "@/components/ui/card"
import { AlertCircle } from "lucide-react"

export function ErrorMessage() {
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
            <p className="mb-4 text-muted-foreground">No pudimos encontrar el producto que estás buscando.</p>
            <div className="mt-4 w-full rounded-lg bg-muted p-4 text-left">
              <p className="mb-2 text-sm font-medium text-foreground">Información técnica:</p>
              <p className="text-xs text-muted-foreground">
                Asegúrate de que tu backend esté corriendo en:{" "}
                <code className="rounded bg-background px-1 py-0.5">{backendUrl}</code>
              </p>
              <p className="mt-2 text-xs text-muted-foreground">
                Puedes configurar la URL del backend con la variable de entorno:{" "}
                <code className="rounded bg-background px-1 py-0.5">NEXT_PUBLIC_BACKEND_URL</code>
              </p>
            </div>
          </div>
        </Card>
      </main>
    </div>
  )
}
