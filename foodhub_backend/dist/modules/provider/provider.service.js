"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProviderService = void 0;
const prisma_1 = require("../../lib/prisma");
const providerInclude = {
    user: { select: { id: true, name: true, email: true } },
    meals: { where: { isAvailable: true }, include: { category: true } },
    _count: { select: { meals: true } },
};
const getAllProviders = async () => {
    return prisma_1.prisma.providerProfile.findMany({ include: providerInclude });
};
const getProviderById = async (id) => {
    return prisma_1.prisma.providerProfile.findUnique({ where: { id }, include: providerInclude });
};
const getProviderByUserId = async (userId) => {
    return prisma_1.prisma.providerProfile.findUnique({ where: { userId }, include: providerInclude });
};
const updateProvider = async (userId, data) => {
    return prisma_1.prisma.providerProfile.update({ where: { userId }, data });
};
exports.ProviderService = {
    getAllProviders,
    getProviderById,
    getProviderByUserId,
    updateProvider,
};
