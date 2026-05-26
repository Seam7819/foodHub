import { prisma } from "../../lib/prisma";

const orderInclude = {
  customer: { select: { name: true, email: true, phone: true } },
  items: {
    include: {
      meal: {
        select: { name: true, image: true, price: true },
      },
    },
  },
};

const createOrder = async (customerId: string, data: {
  items: { id: string; qty: number; price: number }[];
  deliveryAddress: string;
  note?: string;
}) => {
  const total = data.items.reduce((sum, i) => sum + i.price * i.qty, 0);
  return prisma.order.create({
    data: {
      customerId,
      deliveryAddress: data.deliveryAddress,
      note:            data.note,
      total,
      items: {
        create: data.items.map((i) => ({
          mealId: i.id,
          qty:    i.qty,
          price:  i.price,
        })),
      },
    },
    include: orderInclude,
  });
};

const getMyOrders = async (customerId: string) => {
  return prisma.order.findMany({
    where:   { customerId },
    include: orderInclude,
    orderBy: { createdAt: "desc" },
  });
};

const getOrderById = async (id: string) => {
  return prisma.order.findUnique({ where: { id }, include: orderInclude });
};

const cancelOrder = async (id: string) => {
  return prisma.order.update({ where: { id }, data: { status: "CANCELLED" } });
};

const getProviderOrders = async (providerId: string) => {
  return prisma.order.findMany({
    where:   { items: { some: { meal: { providerId } } } },
    include: orderInclude,
    orderBy: { createdAt: "desc" },
  });
};

const updateOrderStatus = async (id: string, status: string) => {
  return prisma.order.update({ where: { id }, data: { status: status as never } });
};

const getAllOrders = async () => {
  return prisma.order.findMany({ include: orderInclude, orderBy: { createdAt: "desc" } });
};

export const OrderService = {
  createOrder,
  getMyOrders,
  getOrderById,
  cancelOrder,
  getProviderOrders,
  updateOrderStatus,
  getAllOrders,
};