"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const prisma_1 = require("../lib/prisma");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
async function main() {
    const hashed = await bcryptjs_1.default.hash("admin123", 10);
    await prisma_1.prisma.user.upsert({
        where: { email: "admin@foodhub.com" },
        update: {},
        create: {
            name: "Admin",
            email: "admin@foodhub.com",
            password: hashed,
            role: "admin",
        },
    });
    const categories = [
        { name: "Bangladeshi", emoji: "🍛" },
        { name: "Burgers", emoji: "🍔" },
        { name: "Pizza", emoji: "🍕" },
        { name: "Sushi", emoji: "🍣" },
        { name: "Desserts", emoji: "🍰" },
        { name: "Drinks", emoji: "🧃" },
        { name: "Chinese", emoji: "🍜" },
        { name: "Salads", emoji: "🥗" },
    ];
    for (const cat of categories) {
        await prisma_1.prisma.category.upsert({
            where: { name: cat.name },
            update: {},
            create: cat,
        });
    }
    console.log("✅ Admin seeded: admin@foodhub.com / admin123");
    console.log("✅ Categories seeded:", categories.length);
}
main()
    .catch(console.error)
    .finally(() => prisma_1.prisma.$disconnect());
