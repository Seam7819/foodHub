"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const zod_1 = require("zod");
const prisma_1 = require("../lib/prisma");
const auth_1 = require("../middlewares/auth");
const router = (0, express_1.Router)();
router.use(auth_1.authenticate);
const orderSchema = zod_1.z.object({
    items: zod_1.z.array(zod_1.z.object({
        id: zod_1.z.string(),
        qty: zod_1.z.number().min(1),
        price: zod_1.z.number().min(0),
    })).min(1),
    deliveryAddress: zod_1.z.string().min(5),
    note: zod_1.z.string().optional(),
});
// POST /api/orders
router.post("/", async (req, res) => {
    const result = orderSchema.safeParse(req.body);
    if (!result.success) {
        res.status(400).json({ message: result.error.issues[0].message });
        return;
    }
    const { items, deliveryAddress, note } = result.data;
    const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);
    const order = await prisma_1.prisma.order.create({
        data: {
            customerId: req.user.id,
            deliveryAddress,
            note,
            total,
            items: {
                create: items.map((i) => ({
                    mealId: i.id,
                    qty: i.qty,
                    price: i.price,
                })),
            },
        },
        include: { items: { include: { meal: true } } },
    });
    res.status(201).json({ order });
});
// GET /api/orders  (customer sees their own)
router.get("/", async (req, res) => {
    const orders = await prisma_1.prisma.order.findMany({
        where: { customerId: req.user.id },
        include: { items: { include: { meal: { select: { name: true, image: true } } } } },
        orderBy: { createdAt: "desc" },
    });
    res.json({ orders });
});
// GET /api/orders/:id
router.get("/:id", async (req, res) => {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    if (!id) {
        res.status(400).json({ message: "Invalid order id" });
        return;
    }
    const order = await prisma_1.prisma.order.findUnique({
        where: { id },
        include: {
            items: { include: { meal: { include: { category: true } } } },
            customer: { select: { name: true, email: true, phone: true } },
        },
    });
    if (!order) {
        res.status(404).json({ message: "Order not found" });
        return;
    }
    if (order.customerId !== req.user.id && req.user.role === "customer") {
        res.status(403).json({ message: "Access denied" });
        return;
    }
    res.json({ order });
});
// PATCH /api/orders/:id/cancel
router.patch("/:id/cancel", async (req, res) => {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    if (!id) {
        res.status(400).json({ message: "Invalid order id" });
        return;
    }
    const order = await prisma_1.prisma.order.findUnique({ where: { id } });
    if (!order) {
        res.status(404).json({ message: "Order not found" });
        return;
    }
    if (order.customerId !== req.user.id) {
        res.status(403).json({ message: "Access denied" });
        return;
    }
    if (order.status !== "PLACED") {
        res.status(400).json({ message: "Can only cancel orders that are still placed" });
        return;
    }
    const updated = await prisma_1.prisma.order.update({
        where: { id },
        data: { status: "CANCELLED" },
    });
    res.json({ order: updated });
});
exports.default = router;
