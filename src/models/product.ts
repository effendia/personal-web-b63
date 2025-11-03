export interface Product {
    id: number,
    name: string,
    price: number,
    description?: string,
    stock?: number
}

export const products: Product[] = [
    {id:1, name: " burger", price: 10000,description:"burger mini ", stock:10 },
    {id:2, name: " nasi goreng", price: 15000, description:" nasi goreng pedas", stock: 5},
    {id:3, name: " mie goreng", price: 12000, description:" mie goreng biasa", stock: 8}
]