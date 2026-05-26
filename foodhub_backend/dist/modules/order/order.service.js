"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderService = void 0;
const prisma_1 = require("../../lib/prisma");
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
const createOrder = async (customerId, data) => {
    const total = data.items.reduce((sum, i) => sum + i.price * i.qty, 0);
    return prisma_1.prisma.order.create({
        data: {
            customerId,
            deliveryAddress: data.deliveryAddress,
            note: data.note,
            total,
            items: {
                create: data.items.map((i) => ({
                    mealId: i.id,
                    qty: i.qty,
                    price: i.price,
                })),
            },
        },
        include: orderInclude,
    });
};
const getMyOrders = async (customerId) => {
    return prisma_1.prisma.order.findMany({
        where: { customerId },
        include: orderInclude,
        orderBy: { createdAt: "desc" },
    });
};
const getOrderById = async (id) => {
    return prisma_1.prisma.order.findUnique({ where: { id }, include: orderInclude });
};
const cancelOrder = async (id) => {
    return prisma_1.prisma.order.update({ where: { id }, data: { status: "CANCELLED" } });
};
const getProviderOrders = async (providerId) => {
    return prisma_1.prisma.order.findMany({
        where: { items: { some: { meal: { providerId } } } },
        include: orderInclude,
        orderBy: { createdAt: "desc" },
    });
};
const updateOrderStatus = async (id, status) => {
    return prisma_1.prisma.order.update({ where: { id }, data: { status: status } });
};
const getAllOrders = async () => {
    return prisma_1.prisma.order.findMany({ include: orderInclude, orderBy: { createdAt: "desc" } });
};
exports.OrderService = {
    createOrder,
    getMyOrders,
    getOrderById,
    cancelOrder,
    getProviderOrders,
    updateOrderStatus,
    getAllOrders,
};
