import Link from "next/link"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Truck } from "lucide-react"

interface Item {
  id: string
  title: string
  price: {
    amount: number
    currency: string
    originalAmount?: number
  }
  shipping: {
    freeShipping: boolean
  }
  pictures: Array<{
    url: string
  }>
}

export function ProductCard({ item }: { item: Item }) {
  const hasDiscount = item.price.originalAmount && item.price.originalAmount > item.price.amount
  const discountPercentage = hasDiscount
    ? Math.round(((item.price.originalAmount! - item.price.amount) / item.price.originalAmount!) * 100)
    : 0

  const formatPrice = (amount: number, currency: string) => {
    const symbol = currency === "USD" ? "$" : currency === "EUR" ? "€" : "$"
    return `${symbol}${amount.toLocaleString("es-AR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
  }

  return (
    <Link href={`/${item.id}`}>
      <Card className="group overflow-hidden transition-shadow hover:shadow-lg">
        <div className="relative aspect-square overflow-hidden bg-muted">
          <img
            src={item.pictures[0]?.url || "/placeholder.svg?height=300&width=300&query=product"}
            alt={item.title}
            className="h-full w-full object-contain p-4 transition-transform group-hover:scale-105"
          />
          {hasDiscount && (
            <Badge variant="destructive" className="absolute left-2 top-2 text-xs">
              {discountPercentage}% OFF
            </Badge>
          )}
        </div>
        <div className="p-4">
          <h4 className="mb-2 line-clamp-2 text-sm leading-tight text-foreground">{item.title}</h4>
          <div className="space-y-1">
            {hasDiscount && (
              <p className="text-xs text-muted-foreground line-through">
                {formatPrice(item.price.originalAmount!, item.price.currency)}
              </p>
            )}
            <p className="text-xl font-semibold text-foreground">
              {formatPrice(item.price.amount, item.price.currency)}
            </p>
          </div>
          {item.shipping.freeShipping && (
            <div className="mt-2 flex items-center gap-1 text-xs text-success">
              <Truck className="h-3 w-3" />
              <span>Envío gratis</span>
            </div>
          )}
        </div>
      </Card>
    </Link>
  )
}
