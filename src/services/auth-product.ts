import { prisma } from "../prisma/client"

export async function createProduct(data: any) {
  const { name, price, description, image } = data;

  const product = await prisma.product.create({
    data: {
      name,
      price,
      description: description ?? null,
      image: image ?? null,
    },
  });

  return product;
}

export async function getProducts() {
  return prisma.product.findMany();
}
export async function updateProduct(id: number, data: any) {
  const { name, price, description, image } = data;

  const product = await prisma.product.update({
    where: { id },
    data: {
      name,
      price,
      description: description ?? null,
      image: image ?? null,
    },
  });

  return product;
}

export async function deleteProduct(id: number) {
  const product = await prisma.product.delete({
    where: { id },
  });

  return product;
}