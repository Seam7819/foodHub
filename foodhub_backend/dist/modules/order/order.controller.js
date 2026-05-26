"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderController = void 0;
const catchAsync_1 = require("../../middlewares/catchAsync");
const sendResponse_1 = require("../../middlewares/sendResponse");
const order_service_1 = require("./order.service");
const prisma_1 = require("../../lib/prisma");
const createOrder = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const order = await order_service_1.OrderService.createOrder(req.user.id, req.body);
    (0, sendResponse_1.sendResponse)(res, { statusCode: 201, success: true, message: "Order placed", data: order });
});
const getMyOrders = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const orders = await order_service_1.OrderService.getMyOrders(req.user.id);
    (0, sendResponse_1.sendResponse)(res, { statusCode: 200, success: true, message: "Orders fetched", data: orders });
});
const getOrderById = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    if (!id) {
        (0, sendResponse_1.sendResponse)(res, { statusCode: 400, success: false, message: "Invalid order id", data: null });
        return;
    }
    const order = await order_service_1.OrderService.getOrderById(id);
    if (!order) {
        (0, sendResponse_1.sendResponse)(res, { statusCode: 404, success: false, message: "Order not found", data: null });
        return;
    }
    // Customer can only see their own order
    if (req.user.role === "customer" && order.customerId !== req.user.id) {
        (0, sendResponse_1.sendResponse)(res, { statusCode: 403, success: false, message: "Access denied", data: null });
        return;
    }
    (0, sendResponse_1.sendResponse)(res, { statusCode: 200, success: true, message: "Order fetched", data: order });
});
const cancelOrder = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    if (!id) {
        (0, sendResponse_1.sendResponse)(res, { statusCode: 400, success: false, message: "Invalid order id", data: null });
        return;
    }
    const order = await order_service_1.OrderService.getOrderById(id);
    if (!order) {
        (0, sendResponse_1.sendResponse)(res, { statusCode: 404, success: false, message: "Order not found", data: null });
        return;
    }
    if (order.customerId !== req.user.id) {
        (0, sendResponse_1.sendResponse)(res, { statusCode: 403, success: false, message: "Access denied", data: null });
        return;
    }
    if (order.status !== "PLACED") {
        (0, sendResponse_1.sendResponse)(res, { statusCode: 400, success: false, message: "Can only cancel placed orders", data: null });
        return;
    }
    const updated = await order_service_1.OrderService.cancelOrder(id);
    (0, sendResponse_1.sendResponse)(res, { statusCode: 200, success: true, message: "Order cancelled", data: updated });
});
// Provider: get their orders
const getProviderOrders = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const profile = await prisma_1.prisma.providerProfile.findUnique({ where: { userId: req.user.id } });
    if (!profile) {
        (0, sendResponse_1.sendResponse)(res, { statusCode: 404, success: false, message: "Provider profile not found", data: null });
        return;
    }
    const orders = await order_service_1.OrderService.getProviderOrders(profile.id);
    (0, sendResponse_1.sendResponse)(res, { statusCode: 200, success: true, message: "Orders fetched", data: orders });
});
// Provider: update order status
const updateOrderStatus = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    if (!id) {
        (0, sendResponse_1.sendResponse)(res, { statusCode: 400, success: false, message: "Invalid order id", data: null });
        return;
    }
    const { status } = req.body;
    const allowed = ["PREPARING", "READY", "DELIVERED"];
    if (!allowed.includes(status)) {
        (0, sendResponse_1.sendResponse)(res, { statusCode: 400, success: false, message: "Invalid status", data: null });
        return;
    }
    const order = await order_service_1.OrderService.updateOrderStatus(id, status);
    (0, sendResponse_1.sendResponse)(res, { statusCode: 200, success: true, message: "Status updated", data: order });
});
// Admin: get all orders
const getAllOrders = (0, catchAsync_1.catchAsync)(async (_req, res) => {
    const orders = await order_service_1.OrderService.getAllOrders();
    (0, sendResponse_1.sendResponse)(res, { statusCode: 200, success: true, message: "All orders", data: orders });
});
exports.OrderController = {
    createOrder,
    getMyOrders,
    getOrderById,
    cancelOrder,
    getProviderOrders,
    updateOrderStatus,
    getAllOrders,
};
