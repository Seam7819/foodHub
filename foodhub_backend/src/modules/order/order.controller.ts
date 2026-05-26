import { Response } from "express";
import { catchAsync }    from "../../middlewares/catchAsync";
import { sendResponse }  from "../../middlewares/sendResponse";
import { OrderService }  from "./order.service";
import { AuthRequest }   from "../../middlewares/auth";
import { prisma }        from "../../lib/prisma";

const createOrder = catchAsync(async (req: AuthRequest, res: Response) => {
  const order = await OrderService.createOrder(req.user!.id, req.body);
  sendResponse(res, { statusCode: 201, success: true, message: "Order placed", data: order });
});

const getMyOrders = catchAsync(async (req: AuthRequest, res: Response) => {
  const orders = await OrderService.getMyOrders(req.user!.id);
  sendResponse(res, { statusCode: 200, success: true, message: "Orders fetched", data: orders });
});

const getOrderById = catchAsync(async (req: AuthRequest, res: Response) => {
  const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  if (!id) {
    sendResponse(res, { statusCode: 400, success: false, message: "Invalid order id", data: null });
    return;
  }
  const order = await OrderService.getOrderById(id);
  if (!order) {
    sendResponse(res, { statusCode: 404, success: false, message: "Order not found", data: null });
    return;
  }
  // Customer can only see their own order
  if (req.user!.role === "customer" && order.customerId !== req.user!.id) {
    sendResponse(res, { statusCode: 403, success: false, message: "Access denied", data: null });
    return;
  }
  sendResponse(res, { statusCode: 200, success: true, message: "Order fetched", data: order });
});

const cancelOrder = catchAsync(async (req: AuthRequest, res: Response) => {
  const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  if (!id) {
    sendResponse(res, { statusCode: 400, success: false, message: "Invalid order id", data: null });
    return;
  }
  const order = await OrderService.getOrderById(id);
  if (!order) {
    sendResponse(res, { statusCode: 404, success: false, message: "Order not found", data: null });
    return;
  }
  if (order.customerId !== req.user!.id) {
    sendResponse(res, { statusCode: 403, success: false, message: "Access denied", data: null });
    return;
  }
  if (order.status !== "PLACED") {
    sendResponse(res, { statusCode: 400, success: false, message: "Can only cancel placed orders", data: null });
    return;
  }
  const updated = await OrderService.cancelOrder(id);
  sendResponse(res, { statusCode: 200, success: true, message: "Order cancelled", data: updated });
});

// Provider: get their orders
const getProviderOrders = catchAsync(async (req: AuthRequest, res: Response) => {
  const profile = await prisma.providerProfile.findUnique({ where: { userId: req.user!.id } });
  if (!profile) {
    sendResponse(res, { statusCode: 404, success: false, message: "Provider profile not found", data: null });
    return;
  }
  const orders = await OrderService.getProviderOrders(profile.id);
  sendResponse(res, { statusCode: 200, success: true, message: "Orders fetched", data: orders });
});

// Provider: update order status
const updateOrderStatus = catchAsync(async (req: AuthRequest, res: Response) => {
  const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  if (!id) {
    sendResponse(res, { statusCode: 400, success: false, message: "Invalid order id", data: null });
    return;
  }
  const { status } = req.body;
  const allowed = ["PREPARING", "READY", "DELIVERED"];
  if (!allowed.includes(status)) {
    sendResponse(res, { statusCode: 400, success: false, message: "Invalid status", data: null });
    return;
  }
  const order = await OrderService.updateOrderStatus(id, status);
  sendResponse(res, { statusCode: 200, success: true, message: "Status updated", data: order });
});

// Admin: get all orders
const getAllOrders = catchAsync(async (_req: AuthRequest, res: Response) => {
  const orders = await OrderService.getAllOrders();
  sendResponse(res, { statusCode: 200, success: true, message: "All orders", data: orders });
});

export const OrderController = {
  createOrder,
  getMyOrders,
  getOrderById,
  cancelOrder,
  getProviderOrders,
  updateOrderStatus,
  getAllOrders,
};