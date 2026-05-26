import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  // Admin user
  const hashed = await bcrypt.hash("admin123", 10);
  await prisma.user.upsert({
    where:  { email: "admin@foodhub.com" },
    update: {},
    create: {
      name:     "Admin",
      email:    "admin@foodhub.com",
      password: hashed,
      role:     "admin",
    },
  });

  // Default categories
  const categories = [
    { name: "Bangladeshi", emoji: "🍛" },
    { name: "Burgers",     emoji: "🍔" },
    { name: "Pizza",       emoji: "🍕" },
    { name: "Sushi",       emoji: "🍣" },
    { name: "Desserts",    emoji: "🍰" },
    { name: "Drinks",      emoji: "🧃" },
    { name: "Chinese",     emoji: "🍜" },
    { name: "Salads",      emoji: "🥗" },
  ];

  for (const cat of categories) {
    await prisma.category.upsert({
      where:  { name: cat.name },
      update: {},
      create: cat,
    });
  }

  console.log("✅ Admin seeded: admin@foodhub.com / admin123");
  console.log("✅ Categories seeded:", categories.length);
}

main().catch(console.error).finally(() => prisma.$disconnect());