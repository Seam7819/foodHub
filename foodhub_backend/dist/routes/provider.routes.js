"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const zod_1 = require("zod");
const prisma_1 = require("../lib/prisma");
const auth_1 = require("../middlewares/auth");
const router = (0, express_1.Router)();
router.use(auth_1.authenticate, (0, auth_1.requireRole)("provider"));
const mealSchema = zod_1.z.object({
    name: zod_1.z.string().min(2),
    description: zod_1.z.string().min(10),
    price: zod_1.z.number().min(1),
    category: zod_1.z.string().min(1),
    image: zod_1.z.string().url().optional().or(zod_1.z.literal("")),
    isAvailable: zod_1.z.boolean().optional(),
});
const getProfile = async (userId) => {
    const profile = await prisma_1.prisma.providerProfile.findUnique({ where: { userId } });
    if (!profile)
        throw new Error("Provider profile not found");
    return profile;
};
// GET /api/provider/meals
router.get("/meals", async (req, res) => {
    const profile = await getProfile(req.user.id);
    const meals = await prisma_1.prisma.meal.findMany({
        where: { providerId: profile.id },
        include: { category: true },
        orderBy: { createdAt: "desc" },
    });
    res.json({ meals });
});
// POST /api/provider/meals
router.post("/meals", async (req, res) => {
    const result = mealSchema.safeParse(req.body);
    if (!result.success) {
        res.status(400).json({ message: result.error.issues[0].message });
        return;
    }
    const profile = await getProfile(req.user.id);
    const { name, description, price, category, image, isAvailable } = result.data;
    let catRecord = await prisma_1.prisma.category.findFirst({ where: { name: { equals: category, mode: "insensitive" } } });
    if (!catRecord)
        catRecord = await prisma_1.prisma.category.create({ data: { name: category } });
    const meal = await prisma_1.prisma.meal.create({
        data: { name, description, price, image: image || null, isAvailable: isAvailable ?? true, providerId: profile.id, categoryId: catRecord.id },
        include: { category: true },
    });
    res.status(201).json({ meal });
});
// PUT /api/provider/meals/:id
router.put("/meals/:id", async (req, res) => {
    const result = mealSchema.safeParse(req.body);
    if (!result.success) {
        res.status(400).json({ message: result.error.issues[0].message });
        return;
    }
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    if (!id) {
        res.status(400).json({ message: "Invalid meal id" });
        return;
    }
    const profile = await getProfile(req.user.id);
    const existing = await prisma_1.prisma.meal.findUnique({ where: { id } });
    if (!existing || existing.providerId !== profile.id) {
        res.status(403).json({ message: "Not your meal" });
        return;
    }
    const { name, description, price, category, image, isAvailable } = result.data;
    let catRecord = await prisma_1.prisma.category.findFirst({ where: { name: { equals: category, mode: "insensitive" } } });
    if (!catRecord)
        catRecord = await prisma_1.prisma.category.create({ data: { name: category } });
    const meal = await prisma_1.prisma.meal.update({
        where: { id },
        data: { name, description, price, image: image || null, isAvailable: isAvailable ?? true, categoryId: catRecord.id },
        include: { category: true },
    });
    res.json({ meal });
});
// DELETE /api/provider/meals/:id
router.delete("/meals/:id", async (req, res) => {
    const profile = await getProfile(req.user.id);
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    if (!id) {
        res.status(400).json({ message: "Invalid meal id" });
        return;
    }
    const existing = await prisma_1.prisma.meal.findUnique({ where: { id } });
    if (!existing || existing.providerId !== profile.id) {
        res.status(403).json({ message: "Not your meal" });
        return;
    }
    await prisma_1.prisma.meal.delete({ where: { id } });
    res.json({ message: "Meal deleted" });
});
// GET /api/provider/orders
router.get("/orders", async (req, res) => {
    const profile = await getProfile(req.user.id);
    const orders = await prisma_1.prisma.order.findMany({
        where: { items: { some: { meal: { providerId: profile.id } } } },
        include: {
            customer: { select: { name: true, email: true, phone: true } },
            items: { include: { meal: { select: { name: true, image: true } } } },
        },
        orderBy: { createdAt: "desc" },
    });
    res.json({ orders });
});
// PATCH /api/provider/orders/:id
router.patch("/orders/:id", async (req, res) => {
    const { status } = req.body;
    const allowed = ["PREPARING", "READY", "DELIVERED"];
    if (!allowed.includes(status)) {
        res.status(400).json({ message: "Invalid status" });
        return;
    }
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    if (!id) {
        res.status(400).json({ message: "Invalid order id" });
        return;
    }
    const order = await prisma_1.prisma.order.update({
        where: { id },
        data: { status },
    });
    res.json({ order });
});
exports.default = router;
