export interface Order {
    id:number
    productId: number
    quantity: number 
    createdAt: Date
}

export let orders: Order[] = []

//agar bisa tambah data
 let orderCounter = 1

 export const getNextOrderId = () => {
    return orderCounter++
 }