"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const prisma_1 = require("../lib/prisma");
const auth_1 = require("../middlewares/auth");
const router = (0, express_1.Router)();
router.use(auth_1.authenticate, (0, auth_1.requireRole)("admin"));
// ── Users ──────────────────────────────────────────────
router.get("/users", async (_req, res) => {
    const users = await prisma_1.prisma.user.findMany({
        select: { id: true, name: true, email: true, role: true, status: true, createdAt: true },
        orderBy: { createdAt: "desc" },
    });
    res.json({ users });
});
router.patch("/users/:id", async (req, res) => {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    if (!id) {
        res.status(400).json({ message: "Invalid user id" });
        return;
    }
    const { status } = req.body;
    const user = await prisma_1.prisma.user.update({
        where: { id },
        data: { status },
        select: { id: true, name: true, status: true },
    });
    res.json({ user });
});
// ── Orders ─────────────────────────────────────────────
router.get("/orders", async (_req, res) => {
    const orders = await prisma_1.prisma.order.findMany({
        include: {
            customer: { select: { name: true, email: true } },
            items: { include: { meal: { select: { name: true } } } },
        },
        orderBy: { createdAt: "desc" },
    });
    res.json({ orders });
});
// ── Meals ──────────────────────────────────────────────
router.get("/meals", async (_req, res) => {
    const meals = await prisma_1.prisma.meal.findMany({
        include: {
            category: true,
            provider: { include: { user: { select: { name: true } } } },
        },
        orderBy: { createdAt: "desc" },
    });
    res.json({ meals });
});
router.post("/meals", async (req, res) => {
    const { name, description, price, category, providerId, image, isAvailable } = req.body;
    if (!name || !description || !price || !providerId) {
        res.status(400).json({ message: "Missing required fields" });
        return;
    }
    let catRecord = category && typeof category === "string"
        ? await prisma_1.prisma.category.findFirst({ where: { name: { equals: category, mode: "insensitive" } } })
        : null;
    if (category && typeof category === "string" && !catRecord)
        catRecord = await prisma_1.prisma.category.create({ data: { name: category } });
    const meal = await prisma_1.prisma.meal.create({
        data: { name, description, price, image: (typeof image === "string" ? image : null) || null, isAvailable: isAvailable ?? true, providerId, categoryId: catRecord?.id },
        include: { category: true, provider: { include: { user: { select: { name: true } } } } },
    });
    res.status(201).json({ meal });
});
router.put("/meals/:id", async (req, res) => {
    const { name, description, price, category, providerId, image, isAvailable } = req.body;
    let catRecord = category && typeof category === "string"
        ? await prisma_1.prisma.category.findFirst({ where: { name: { equals: category, mode: "insensitive" } } })
        : null;
    if (category && typeof category === "string" && !catRecord)
        catRecord = await prisma_1.prisma.category.create({ data: { name: category } });
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    if (!id) {
        res.status(400).json({ message: "Invalid meal id" });
        return;
    }
    const meal = await prisma_1.prisma.meal.update({
        where: { id },
        data: { name, description, price, image: (typeof image === "string" ? image : null) || null, isAvailable: isAvailable ?? true, providerId, categoryId: catRecord?.id },
        include: { category: true, provider: { include: { user: { select: { name: true } } } } },
    });
    res.json({ meal });
});
router.delete("/meals/:id", async (req, res) => {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    if (!id) {
        res.status(400).json({ message: "Invalid meal id" });
        return;
    }
    await prisma_1.prisma.meal.delete({ where: { id } });
    res.json({ message: "Meal deleted" });
});
// ── Categories ─────────────────────────────────────────
router.get("/categories", async (_req, res) => {
    const categories = await prisma_1.prisma.category.findMany({
        include: { _count: { select: { meals: true } } },
        orderBy: { name: "asc" },
    });
    res.json({ categories });
});
router.post("/categories", async (req, res) => {
    const { name, emoji, description } = req.body;
    if (!name) {
        res.status(400).json({ message: "Name is required" });
        return;
    }
    const existing = await prisma_1.prisma.category.findFirst({ where: { name: { equals: name, mode: "insensitive" } } });
    if (existing) {
        res.status(409).json({ message: "Category already exists" });
        return;
    }
    const category = await prisma_1.prisma.category.create({ data: { name, emoji, description } });
    res.status(201).json({ category });
});
router.put("/categories/:id", async (req, res) => {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    if (!id) {
        res.status(400).json({ message: "Invalid category id" });
        return;
    }
    const { name, emoji, description } = req.body;
    const category = await prisma_1.prisma.category.update({
        where: { id },
        data: { name, emoji, description },
    });
    res.json({ category });
});
router.delete("/categories/:id", async (req, res) => {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    if (!id) {
        res.status(400).json({ message: "Invalid category id" });
        return;
    }
    await prisma_1.prisma.category.delete({ where: { id } });
    res.json({ message: "Category deleted" });
});
exports.default = router;
