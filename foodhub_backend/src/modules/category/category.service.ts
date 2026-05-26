import { prisma } from "../../lib/prisma";

const getAllCategories = async () => {
  return prisma.category.findMany({
    include: { _count: { select: { meals: true } } },
    orderBy: { name: "asc" },
  });
};

const createCategory = async (data: { name: string; emoji?: string; description?: string }) => {
  return prisma.category.create({ data });
};

const updateCategory = async (id: string, data: { name?: string; emoji?: string; description?: string }) => {
  return prisma.category.update({ where: { id }, data });
};

const deleteCategory = async (id: string) => {
  return prisma.category.delete({ where: { id } });
};

export const CategoryService = {
  getAllCategories,
  createCategory,
  updateCategory,
  deleteCategory,
};