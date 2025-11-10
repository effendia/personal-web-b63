import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient()

async function main()  {
// clear old data
  await prisma.order.deleteMany();
  await prisma.product.deleteMany()
  await prisma.user.deleteMany()

  // create users 
  const users = await prisma.user.createMany({
    data: [
        { name: "Amel", email:"amel@gmail.com" },
        { name: "budi", email:"budi@gmail.com" },
        { name: "putri", email:"putri@gmail.com" },
    ]
  })
  // create users 
  const products = await prisma.product.createMany({
    data: [
        { name: "pulpen", price:3000, stock: 10 },
        { name: "pensil", price: 2000, stock: 20 },
        { name: "tas", price: 15000, stock: 5 },
        { name: "buku", price: 50000, stock: 7 },
        { name: "sepatu", price: 200000, stock: 1 }
       
    ]
  })

  await prisma.order.createMany({
    data: [
       { userId :1, productId: 1, quantity: 2 },
       { userId :3, productId: 2, quantity: 1 },
       { userId :1, productId: 3, quantity: 1 },
       { userId :2, productId: 4, quantity: 1 },
       { userId :2, productId: 1, quantity: 6 },
       { userId :1, productId: 5, quantity: 3 }
    ]
  }) 

}

main()
.then(() => {
    console.log("seeding compeleted")
})
.catch((e) => {
    console.error(e)
})
.finally(async () => {
    await prisma.$disconnect()
})