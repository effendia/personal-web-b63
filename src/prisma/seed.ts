import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {

  //  Hapus data lama 
  await prisma.comment.deleteMany();
  await prisma.post.deleteMany();
  await prisma.category.deleteMany();

  //  Category
  const technologi = await prisma.category.create({
    data: { name: "technologi"}
  })
  const sport = await prisma.category.create({
    data: { name: "sport"}
  })
  const food = await prisma.category.create({
    data: { name: "food"}
  })
  // Tambah Post
  const techPost1 = await prisma.post.create({
    data: {
        title: "belajar typescript",
        content: "typescript merupakan pelajaran pertama saya",
        categoryId: technologi.id,
        comments: {
            create: [
                { content: " keren banget"},
                { content: " semangat ya"}
                
            ]
        }
    }
  });
  const sport1 = await prisma.post.create({
    data: {
        title: " lari pagi",
        content: " lari pagi di gbk",
        categoryId: sport.id,
        comments: {
            create: [
                { content: " weekend yg seru!"},
                { content: " lari bareng yuk"},
                { content: " jangan lupa pemanasan!"}
                
            ]
        }
    }
  });
  const techPost2 = await prisma.post.create({
    data: {
        title: " laptop dengan harga ramah di kantong",
        content: " laptop dengan kualitas baik, dan harga terbaik",
        categoryId: technologi.id,
        comments: {
            create: [
                { content: " laptopnya keren"},
                { content: " bagus banget"},
                { content: " ini sangat menarik"},
                { content: " aku ingin membelinya"},
                
            ]
        }
    }
  });
   const food1 = await prisma.post.create({
    data: {
      title: "Makanan Enak!",
      content: "Nasi goreng adalah favorit!",
      categoryId: food.id,
      comments: {
        create: [
            { content: "Lapar nih" },
             { content: "Aku suka nasi goreng" }],
      },
    },
  });

  console.log(" Seeding is running");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
