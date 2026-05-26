"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CategoryService = void 0;
const prisma_1 = require("../../lib/prisma");
const getAllCategories = async () => {
    return prisma_1.prisma.category.findMany({
        include: { _count: { select: { meals: true } } },
        orderBy: { name: "asc" },
    });
};
const createCategory = async (data) => {
    return prisma_1.prisma.category.create({ data });
};
const updateCategory = async (id, data) => {
    return prisma_1.prisma.category.update({ where: { id }, data });
};
const deleteCategory = async (id) => {
    return prisma_1.prisma.category.delete({ where: { id } });
};
exports.CategoryService = {
    getAllCategories,
    createCategory,
    updateCategory,
    deleteCategory,
};
