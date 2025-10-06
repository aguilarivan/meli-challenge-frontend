import { notFound } from "next/navigation"
import { ProductDetail } from "@/components/product-detail"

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

async function getItem(id: string): Promise<Item | null> {
  const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:8080"

  try {
    console.log("[v0] Fetching item from:", `${backendUrl}/api/v1/items/${id}`)

    const res = await fetch(`${backendUrl}/api/v1/items/${id}`, {
      cache: "no-store",
    })

    console.log("[v0] Response status:", res.status)

    if (!res.ok) {
      console.log("[v0] Response not OK:", res.statusText)
      return null
    }

    const data = await res.json()
    console.log("[v0] Item fetched successfully:", data.id)
    return data
  } catch (error) {
    console.error("[v0] Error fetching item:", error)
    console.error("[v0] Make sure your backend is running at:", backendUrl)
    return null
  }
}

export default async function ItemPage({
  params,
}: {
  params: { id: string }
}) {
  const { id } = params
  const item = await getItem(id)

  if (!item) {
    notFound()
  }

  return <ProductDetail item={item} />
}
