import { prisma } from "../../lib/prisma";

const providerInclude = {
  user:  { select: { id: true, name: true, email: true } },
  meals: { where: { isAvailable: true }, include: { category: true } },
  _count: { select: { meals: true } },
};

const getAllProviders = async () => {
  return prisma.providerProfile.findMany({ include: providerInclude });
};

const getProviderById = async (id: string) => {
  return prisma.providerProfile.findUnique({ where: { id }, include: providerInclude });
};

const getProviderByUserId = async (userId: string) => {
  return prisma.providerProfile.findUnique({ where: { userId }, include: providerInclude });
};

const updateProvider = async (userId: string, data: { description?: string; address?: string; image?: string }) => {
  return prisma.providerProfile.update({ where: { userId }, data });
};

export const ProviderService = {
  getAllProviders,
  getProviderById,
  getProviderByUserId,
  updateProvider,
};