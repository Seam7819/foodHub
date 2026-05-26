import { Router } from "express";
import { OrderController }  from "./order.controller";
import { authenticate, requireRole } from "../../middlewares/auth";
import { validateRequest }   from "../../middlewares/validateRequest";
import { createOrderSchema, updateOrderStatusSchema } from "./order.validation";

const router = Router();

// Customer
router.post("/",           authenticate, requireRole("customer"), validateRequest(createOrderSchema), OrderController.createOrder);
router.get("/my-orders",   authenticate, OrderController.getMyOrders);
router.get("/:id",         authenticate, OrderController.getOrderById);
router.patch("/:id/cancel",authenticate, requireRole("customer"), OrderController.cancelOrder);

// Provider
router.get("/provider/orders",      authenticate, requireRole("provider"), OrderController.getProviderOrders);
router.patch("/provider/orders/:id",authenticate, requireRole("provider"), validateRequest(updateOrderStatusSchema), OrderController.updateOrderStatus);

// Admin
router.get("/admin/all", authenticate, requireRole("admin"), OrderController.getAllOrders);

export const OrderRoutes = router;