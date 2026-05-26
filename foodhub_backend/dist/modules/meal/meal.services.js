"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MealService = void 0;
const prisma_1 = require("../../lib/prisma");
const mealInclude = {
    category: { select: { id: true, name: true, emoji: true } },
    provider: {
        select: {
            id: true,
            user: { select: { id: true, name: true } },
        },
    },
    reviews: {
        include: { customer: { select: { name: true } } },
    },
};
const getOrCreateCategory = async (name) => {
    let cat = await prisma_1.prisma.category.findFirst({
        where: { name: { equals: name, mode: "insensitive" } },
    });
    if (!cat)
        cat = await prisma_1.prisma.category.create({ data: { name } });
    return cat;
};
const getAllMeals = async (query) => {
    const { category, search, providerId } = query;
    return prisma_1.prisma.meal.findMany({
        where: {
            isAvailable: true,
            ...(category && { category: { name: { equals: category, mode: "insensitive" } } }),
            ...(providerId && { providerId }),
            ...(search && {
                OR: [
                    { name: { contains: search, mode: "insensitive" } },
                    { description: { contains: search, mode: "insensitive" } },
                ],
            }),
        },
        include: mealInclude,
        orderBy: { createdAt: "desc" },
    });
};
const getMealById = async (id) => {
    return prisma_1.prisma.meal.findUnique({ where: { id }, include: mealInclude });
};
const createMeal = async (data) => {
    const cat = await getOrCreateCategory(data.category);
    return prisma_1.prisma.meal.create({
        data: {
            name: data.name,
            description: data.description,
            price: data.price,
            image: data.image || null,
            isAvailable: data.isAvailable ?? true,
            providerId: data.providerId,
            categoryId: cat.id,
        },
        include: mealInclude,
    });
};
const updateMeal = async (id, data) => {
    let categoryId;
    if (data.category) {
        const cat = await getOrCreateCategory(data.category);
        categoryId = cat.id;
    }
    const updatePayload = {
        ...(data.name !== undefined ? { name: data.name } : {}),
        ...(data.description !== undefined ? { description: data.description } : {}),
        ...(data.price !== undefined ? { price: data.price } : {}),
        ...(data.image !== undefined ? { image: data.image || null } : {}),
        ...(data.isAvailable !== undefined ? { isAvailable: data.isAvailable } : {}),
        ...(data.providerId !== undefined ? { providerId: data.providerId } : {}),
        ...(categoryId ? { categoryId } : {}),
    };
    return prisma_1.prisma.meal.update({
        where: { id },
        data: updatePayload,
        include: mealInclude,
    });
};
const deleteMeal = async (id) => {
    return prisma_1.prisma.meal.delete({ where: { id } });
};
exports.MealService = {
    getAllMeals,
    getMealById,
    createMeal,
    updateMeal,
    deleteMeal,
};
