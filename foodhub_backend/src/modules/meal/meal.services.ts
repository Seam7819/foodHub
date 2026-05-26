
import { Prisma } from "@prisma/client";
import { prisma } from "../../lib/prisma";

const mealInclude = {
  category: { select: { id: true, name: true, emoji: true } },
  provider: {
    select: {
      id:   true,
      user: { select: { id: true, name: true } },
    },
  },
  reviews: {
    include: { customer: { select: { name: true } } },
  },
};

const getOrCreateCategory = async (name: string) => {
  let cat = await prisma.category.findFirst({
    where: { name: { equals: name, mode: "insensitive" } },
  });
  if (!cat) cat = await prisma.category.create({ data: { name } });
  return cat;
};

const getAllMeals = async (query: Record<string, string>) => {
  const { category, search, providerId } = query;
  return prisma.meal.findMany({
    where: {
      isAvailable: true,
      ...(category   && { category: { name: { equals: category, mode: "insensitive" } } }),
      ...(providerId && { providerId }),
      ...(search     && {
        OR: [
          { name:        { contains: search, mode: "insensitive" } },
          { description: { contains: search, mode: "insensitive" } },
        ],
      }),
    },
    include: mealInclude,
    orderBy: { createdAt: "desc" },
  });
};

const getMealById = async (id: string) => {
  return prisma.meal.findUnique({ where: { id }, include: mealInclude });
};

const createMeal = async (data: {
  name: string; description: string; price: number;
  category: string; image?: string; isAvailable?: boolean; providerId: string;
}) => {
  const cat = await getOrCreateCategory(data.category);
  return prisma.meal.create({
    data: {
      name:        data.name,
      description: data.description,
      price:       data.price,
      image:       data.image || null,
      isAvailable: data.isAvailable ?? true,
      providerId:  data.providerId,
      categoryId:  cat.id,
    },
    include: mealInclude,
  });
};

const updateMeal = async (id: string, data: {
  name?: string; description?: string; price?: number;
  category?: string; image?: string; isAvailable?: boolean; providerId?: string;
}) => {
  let categoryId: string | undefined;
  if (data.category) {
    const cat = await getOrCreateCategory(data.category);
    categoryId = cat.id;
  }

  const updatePayload: Prisma.MealUpdateInput | Prisma.MealUncheckedUpdateInput = {
    ...(data.name !== undefined ? { name: data.name } : {}),
    ...(data.description !== undefined ? { description: data.description } : {}),
    ...(data.price !== undefined ? { price: data.price } : {}),
    ...(data.image !== undefined ? { image: data.image || null } : {}),
    ...(data.isAvailable !== undefined ? { isAvailable: data.isAvailable } : {}),
    ...(data.providerId !== undefined ? { providerId: data.providerId } : {}),
    ...(categoryId ? { categoryId } : {}),
  };

  return prisma.meal.update({
    where: { id },
    data: updatePayload,
    include: mealInclude,
  });
};

const deleteMeal = async (id: string) => {
  return prisma.meal.delete({ where: { id } });
};

export const MealService = {
  getAllMeals,
  getMealById,
  createMeal,
  updateMeal,
  deleteMeal,
};