import { Product } from "./products"

interface Order {
    id: number
    date: Date
    items: ProductItem[]
    total: number 
}

interface ProductItem {
    product: Product
    quantity: number
    unitPrice: number
    subtotal: number
}

interface SellProduct {
    id: number
    quantity: number
}

export type {Order, ProductItem, SellProduct}