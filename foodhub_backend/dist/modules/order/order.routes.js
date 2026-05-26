"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderRoutes = void 0;
const express_1 = require("express");
const order_controller_1 = require("./order.controller");
const auth_1 = require("../../middlewares/auth");
const validateRequest_1 = require("../../middlewares/validateRequest");
const order_validation_1 = require("./order.validation");
const router = (0, express_1.Router)();
// Customer
router.post("/", auth_1.authenticate, (0, auth_1.requireRole)("customer"), (0, validateRequest_1.validateRequest)(order_validation_1.createOrderSchema), order_controller_1.OrderController.createOrder);
router.get("/my-orders", auth_1.authenticate, order_controller_1.OrderController.getMyOrders);
router.get("/:id", auth_1.authenticate, order_controller_1.OrderController.getOrderById);
router.patch("/:id/cancel", auth_1.authenticate, (0, auth_1.requireRole)("customer"), order_controller_1.OrderController.cancelOrder);
// Provider
router.get("/provider/orders", auth_1.authenticate, (0, auth_1.requireRole)("provider"), order_controller_1.OrderController.getProviderOrders);
router.patch("/provider/orders/:id", auth_1.authenticate, (0, auth_1.requireRole)("provider"), (0, validateRequest_1.validateRequest)(order_validation_1.updateOrderStatusSchema), order_controller_1.OrderController.updateOrderStatus);
// Admin
router.get("/admin/all", auth_1.authenticate, (0, auth_1.requireRole)("admin"), order_controller_1.OrderController.getAllOrders);
exports.OrderRoutes = router;
