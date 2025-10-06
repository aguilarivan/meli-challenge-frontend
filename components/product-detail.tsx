"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import {
  ShoppingCart,
  Heart,
  Truck,
  Shield,
  Star,
  CreditCard,
  Package,
  Store,
  ChevronLeft,
  ChevronRight,
  ThumbsUp,
} from "lucide-react"
import { useState, useEffect } from "react"
import { ProductCard } from "@/components/product-card"

interface Item {
  id: string
  title: string
  description: string
  category?: {
    id: number
    fullPath: string
  }
  newCondition: boolean
  availableQuantity: number
  soldQuantity: number
  interestFreeInstallments: number[]
  price: {
    amount: number
    currency: string
    originalAmount?: number
    taxAmount?: number
    taxIncluded?: boolean
  }
  seller: {
    id: number
    name: string
    reputation: number
    totalSales: number
    goodService?: boolean
    mercadoLevel?: string
  }
  shipping: {
    freeShipping: boolean
    storePickUp?: boolean
    shippingMode: string
  }
  itemAttributes: Array<{
    attributeGroupName: string
    keyValueAttribute: Array<{
      name: string
      valueField: string
    }>
  }>
  paymentMethods: Array<{
    name: string
    interestFreeInstallments: number
    creditCard: boolean
    debitCard: boolean
  }>
  pictures: Array<{
    url: string
    position: number
    width: number
    height: number
  }>
  opinions?: Array<{
    id: number
    score: number
    text: string
    likes: number
    dateCreated: string
  }>
  cpa?: number
}

export function ProductDetail({ item }: { item: Item }) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [recommendedProducts, setRecommendedProducts] = useState<Item[]>([])
  const [loadingRecommended, setLoadingRecommended] = useState(true)

  useEffect(() => {
    const fetchRecommendedProducts = async () => {
      const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:8080"
      try {
        const res = await fetch(`${backendUrl}/api/v1/items/seller/${item.seller.id}`, {
          cache: "no-store",
        })
        if (res.ok) {
          const data = await res.json()
          // Filter out the current product from recommendations
          const filtered = data.content.filter((product: Item) => product.id !== item.id)
          setRecommendedProducts(filtered)
        }
      } catch (error) {
        console.error("[v0] Error fetching recommended products:", error)
      } finally {
        setLoadingRecommended(false)
      }
    }

    fetchRecommendedProducts()
  }, [item.seller.id, item.id])

  const hasDiscount = item.price.originalAmount && item.price.originalAmount > item.price.amount
  const discountPercentage = hasDiscount
    ? Math.round(((item.price.originalAmount! - item.price.amount) / item.price.originalAmount!) * 100)
    : 0

  const formatPrice = (amount: number, currency: string) => {
    const symbol = currency === "USD" ? "$" : currency === "EUR" ? "€" : "$"
    return `${symbol}${amount.toLocaleString("es-AR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("es-AR", { year: "numeric", month: "long", day: "numeric" })
  }

  const getAverageRating = () => {
    if (!item.opinions || item.opinions.length === 0) return 0
    const sum = item.opinions.reduce((acc, opinion) => acc + opinion.score, 0)
    return (sum / item.opinions.length).toFixed(1)
  }

  const renderStars = (score: number) => {
    return (
      <div className="flex gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`h-4 w-4 ${star <= score ? "fill-warning text-warning" : "fill-muted text-muted"}`}
          />
        ))}
      </div>
    )
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % item.pictures.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + item.pictures.length) % item.pictures.length)
  }

  const getMercadoLevelColor = (level?: string) => {
    switch (level) {
      case "GOLD":
        return "bg-yellow-500 text-white"
      case "PLATINUM":
        return "bg-slate-400 text-white"
      case "SILVER":
        return "bg-slate-300 text-slate-800"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-[#FFE600] shadow-sm">
        <div className="container mx-auto flex h-14 items-center justify-between px-4">
          <div className="flex items-center gap-8">
            <h1 className="text-xl font-bold text-foreground">Mercado Libre Copy</h1>
            <input
              type="search"
              placeholder="Buscar productos..."
              className="hidden h-9 w-96 rounded-sm border-0 px-4 text-sm shadow-sm md:block"
            />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">
        {item.category && (
          <div className="mb-4 text-sm text-muted-foreground">
            {item.category.fullPath.split(" > ").map((crumb, index, array) => (
              <span key={index}>
                {crumb}
                {index < array.length - 1 && <span className="mx-2">›</span>}
              </span>
            ))}
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Left Column - Image and Details */}
          <div className="lg:col-span-2">
            <Card className="overflow-hidden">
              <div className="relative bg-card p-8">
                <div className="flex items-center justify-center">
                  <img
                    src={item.pictures[currentImageIndex]?.url || "/placeholder.svg?height=500&width=500&query=product"}
                    alt={`${item.title} - imagen ${currentImageIndex + 1}`}
                    className="h-auto max-h-[500px] w-full object-contain"
                  />
                </div>

                {/* Image navigation buttons */}
                {item.pictures.length > 1 && (
                  <>
                    <Button
                      variant="outline"
                      size="icon"
                      className="absolute left-4 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur-sm"
                      onClick={prevImage}
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      className="absolute right-4 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur-sm"
                      onClick={nextImage}
                    >
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </>
                )}

                {/* Image thumbnails */}
                {item.pictures.length > 1 && (
                  <div className="mt-4 flex justify-center gap-2">
                    {item.pictures.map((pic, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`h-16 w-16 overflow-hidden rounded border-2 transition-all ${
                          index === currentImageIndex
                            ? "border-primary"
                            : "border-transparent opacity-60 hover:opacity-100"
                        }`}
                      >
                        <img
                          src={pic.url || "/placeholder.svg?height=64&width=64&query=thumbnail"}
                          alt={`Miniatura ${index + 1}`}
                          className="h-full w-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Product Info */}
              <div className="p-6">
                <div className="mb-4 flex items-center gap-2 text-sm text-muted-foreground">
                  <span className={item.newCondition ? "text-success" : "text-muted-foreground"}>
                    {item.newCondition ? "Nuevo" : "Usado"}
                  </span>
                  <span>|</span>
                  <span>{item.soldQuantity} vendidos</span>
                </div>

                <h2 className="mb-4 text-2xl font-semibold text-balance leading-tight text-foreground">{item.title}</h2>

                <div className="mb-6">
                  {hasDiscount && (
                    <div className="mb-2 flex items-center gap-2">
                      <span className="text-lg text-muted-foreground line-through">
                        {formatPrice(item.price.originalAmount!, item.price.currency)}
                      </span>
                      <Badge variant="destructive" className="text-xs">
                        {discountPercentage}% OFF
                      </Badge>
                    </div>
                  )}
                  <div className="text-4xl font-light text-foreground">
                    {formatPrice(item.price.amount, item.price.currency)}
                  </div>
                  {item.interestFreeInstallments.length > 0 && (
                    <p className="mt-2 text-sm text-success">
                      en {Math.max(...item.interestFreeInstallments)}x{" "}
                      {formatPrice(item.price.amount / Math.max(...item.interestFreeInstallments), item.price.currency)}{" "}
                      sin interés
                    </p>
                  )}
                  {item.price.taxIncluded && <p className="mt-1 text-xs text-muted-foreground">Impuestos incluidos</p>}
                </div>

                <Separator className="my-6" />

                <div className="mb-6 space-y-3">
                  <div className="flex items-start gap-3">
                    <Truck className="mt-1 h-5 w-5 text-success" />
                    <div>
                      <p className="font-medium text-foreground">
                        {item.shipping.freeShipping ? (
                          <span className="text-success">Envío gratis</span>
                        ) : (
                          "Envío a calcular"
                        )}
                      </p>
                      <p className="text-sm text-muted-foreground">Modo: {item.shipping.shippingMode}</p>
                    </div>
                  </div>
                  {item.shipping.storePickUp && (
                    <div className="flex items-start gap-3">
                      <Store className="mt-1 h-5 w-5 text-primary" />
                      <div>
                        <p className="font-medium text-foreground">Retiro en tienda disponible</p>
                        <p className="text-sm text-muted-foreground">Retirá gratis en el local</p>
                      </div>
                    </div>
                  )}
                </div>

                <Separator className="my-6" />

                {/* Stock */}
                <div className="mb-6">
                  <div className="flex items-center gap-2">
                    <Package className="h-5 w-5 text-muted-foreground" />
                    <span className="text-sm text-foreground">
                      Stock disponible: <span className="font-medium">{item.availableQuantity} unidades</span>
                    </span>
                  </div>
                </div>

                <Separator className="my-6" />

                {/* Description */}
                <div>
                  <h3 className="mb-3 text-lg font-semibold text-foreground">Descripción</h3>
                  <p className="text-pretty leading-relaxed text-muted-foreground">{item.description}</p>
                </div>

                {item.itemAttributes.length > 0 && (
                  <>
                    <Separator className="my-6" />
                    <div>
                      <h3 className="mb-4 text-lg font-semibold text-foreground">Características del producto</h3>
                      <Accordion type="multiple" className="w-full">
                        {item.itemAttributes.map((group, groupIndex) => (
                          <AccordionItem key={groupIndex} value={`item-${groupIndex}`}>
                            <AccordionTrigger className="text-base font-medium">
                              {group.attributeGroupName}
                            </AccordionTrigger>
                            <AccordionContent>
                              <div className="space-y-3 pt-2">
                                {group.keyValueAttribute.map((attr, attrIndex) => (
                                  <div key={attrIndex} className="grid grid-cols-2 gap-4 text-sm">
                                    <span className="font-medium text-foreground">{attr.name}</span>
                                    <span className="text-muted-foreground">{attr.valueField}</span>
                                  </div>
                                ))}
                              </div>
                            </AccordionContent>
                          </AccordionItem>
                        ))}
                      </Accordion>
                    </div>
                  </>
                )}

                {item.opinions && item.opinions.length > 0 && (
                  <>
                    <Separator className="my-6" />
                    <div>
                      <div className="mb-6">
                        <h3 className="mb-4 text-lg font-semibold text-foreground">Opiniones del producto</h3>
                        <div className="flex items-center gap-4 rounded-lg bg-muted/50 p-4">
                          <div className="flex flex-col items-center">
                            <div className="text-3xl font-bold text-foreground">{getAverageRating()}</div>
                            <div className="mt-1">{renderStars(Math.round(Number(getAverageRating())))}</div>
                          </div>
                          <div className="text-sm text-muted-foreground">
                            Promedio entre {item.opinions.length} opiniones
                          </div>
                        </div>
                      </div>

                      <div className="space-y-4">
                        {item.opinions.map((opinion) => (
                          <Card key={opinion.id} className="p-4">
                            <div className="mb-3 flex items-start justify-between">
                              <div className="flex items-center gap-2">{renderStars(opinion.score)}</div>
                              <span className="text-xs text-muted-foreground">{formatDate(opinion.dateCreated)}</span>
                            </div>
                            <p className="mb-3 text-pretty leading-relaxed text-foreground">{opinion.text}</p>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <ThumbsUp className="h-4 w-4" />
                              <span>{opinion.likes}</span>
                            </div>
                          </Card>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </div>
            </Card>

            {!loadingRecommended && recommendedProducts.length > 0 && (
              <div className="mt-6">
                <h3 className="mb-4 text-xl font-semibold text-foreground">Más productos de {item.seller.name}</h3>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {recommendedProducts.slice(0, 6).map((product) => (
                    <ProductCard key={product.id} item={product} />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Purchase Options */}
          <div className="lg:col-span-1">
            <div className="sticky top-20 space-y-4">
              {/* Purchase Card */}
              <Card className="p-6">
                <Button size="lg" className="mb-3 w-full bg-primary text-primary-foreground hover:bg-primary/90">
                  <ShoppingCart className="mr-2 h-5 w-5" />
                  Comprar ahora
                </Button>
                <Button size="lg" variant="outline" className="w-full bg-transparent">
                  Agregar al carrito
                </Button>
                <Button size="lg" variant="ghost" className="mt-2 w-full">
                  <Heart className="mr-2 h-5 w-5" />
                  Agregar a favoritos
                </Button>
              </Card>

              <Card className="p-6">
                <h3 className="mb-4 text-sm font-semibold text-foreground">Información del vendedor</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <p className="font-medium text-primary">{item.seller.name}</p>
                    {item.seller.mercadoLevel && (
                      <Badge className={getMercadoLevelColor(item.seller.mercadoLevel)}>
                        {item.seller.mercadoLevel}
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <Star className="h-4 w-4 fill-warning text-warning" />
                    <span className="text-sm text-foreground">{item.seller.reputation.toFixed(1)}</span>
                    <span className="text-sm text-muted-foreground">({item.seller.totalSales} ventas)</span>
                  </div>
                  {item.seller.goodService && (
                    <div className="flex items-center gap-2">
                      <Shield className="h-4 w-4 text-success" />
                      <span className="text-xs text-success">Buen servicio</span>
                    </div>
                  )}
                  <Button variant="outline" size="sm" className="w-full bg-transparent">
                    Ver más productos
                  </Button>
                </div>
              </Card>

              <Card className="p-6">
                <div className="mb-4 flex items-center gap-2">
                  <CreditCard className="h-5 w-5 text-muted-foreground" />
                  <h3 className="text-sm font-semibold text-foreground">Medios de pago</h3>
                </div>
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="payment-methods">
                    <AccordionTrigger className="text-sm">Ver todos los medios de pago</AccordionTrigger>
                    <AccordionContent>
                      <div className="space-y-3 pt-2">
                        {item.paymentMethods.map((method, index) => (
                          <div key={index} className="space-y-1">
                            <p className="text-sm font-medium text-foreground">{method.name}</p>
                            <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
                              {method.creditCard && <Badge variant="outline">Crédito</Badge>}
                              {method.debitCard && <Badge variant="outline">Débito</Badge>}
                            </div>
                            <p className="text-xs text-success">
                              Hasta {method.interestFreeInstallments} cuotas sin interés
                            </p>
                          </div>
                        ))}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </Card>

              {/* Guarantee */}
              <Card className="p-6">
                <div className="flex items-start gap-3">
                  <Shield className="mt-0.5 h-5 w-5 text-primary" />
                  <div>
                    <h3 className="mb-1 text-sm font-semibold text-foreground">Compra Protegida</h3>
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      Recibí el producto que esperabas o te devolvemos tu dinero.
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
