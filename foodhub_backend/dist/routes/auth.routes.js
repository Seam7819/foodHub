"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const zod_1 = require("zod");
const prisma_1 = require("../lib/prisma");
const auth_1 = require("../middlewares/auth");
const router = (0, express_1.Router)();
const registerSchema = zod_1.z.object({
    name: zod_1.z.string().min(2),
    email: zod_1.z.string().email(),
    password: zod_1.z.string().min(6),
    role: zod_1.z.enum(["customer", "provider"]),
    phone: zod_1.z.string().optional(),
});
const loginSchema = zod_1.z.object({
    email: zod_1.z.string().email(),
    password: zod_1.z.string().min(1),
});
const signToken = (user) => jsonwebtoken_1.default.sign({ id: user.id, email: user.email, role: user.role, name: user.name }, process.env.JWT_SECRET, { expiresIn: "7d" });
// POST /api/auth/register
router.post("/register", async (req, res) => {
    const result = registerSchema.safeParse(req.body);
    if (!result.success) {
        res.status(400).json({ message: result.error.issues[0].message });
        return;
    }
    const { name, email, password, role, phone } = result.data;
    const existing = await prisma_1.prisma.user.findUnique({ where: { email } });
    if (existing) {
        res.status(409).json({ message: "Email already registered" });
        return;
    }
    const hashed = await bcryptjs_1.default.hash(password, 10);
    const user = await prisma_1.prisma.user.create({
        data: { name, email, password: hashed, role, phone },
    });
    if (role === "provider") {
        await prisma_1.prisma.providerProfile.create({ data: { userId: user.id } });
    }
    res.status(201).json({ message: "Account created successfully" });
});
// POST /api/auth/login
router.post("/login", async (req, res) => {
    const result = loginSchema.safeParse(req.body);
    if (!result.success) {
        res.status(400).json({ message: "Invalid input" });
        return;
    }
    const { email, password } = result.data;
    const user = await prisma_1.prisma.user.findUnique({ where: { email } });
    if (!user) {
        res.status(401).json({ message: "Invalid email or password" });
        return;
    }
    if (user.status === "suspended") {
        res.status(403).json({ message: "Your account has been suspended" });
        return;
    }
    const valid = await bcryptjs_1.default.compare(password, user.password);
    if (!valid) {
        res.status(401).json({ message: "Invalid email or password" });
        return;
    }
    const token = signToken(user);
    res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
});
// GET /api/auth/me
router.get("/me", auth_1.authenticate, async (req, res) => {
    const user = await prisma_1.prisma.user.findUnique({
        where: { id: req.user.id },
        select: { id: true, name: true, email: true, role: true, phone: true, status: true },
    });
    res.json({ user });
});
// PATCH /api/auth/me
router.patch("/me", auth_1.authenticate, async (req, res) => {
    const { name, phone } = req.body;
    const user = await prisma_1.prisma.user.update({
        where: { id: req.user.id },
        data: { name, phone },
        select: { id: true, name: true, email: true, phone: true },
    });
    res.json({ user });
});
// PATCH /api/auth/change-password
router.patch("/change-password", auth_1.authenticate, async (req, res) => {
    const { currentPassword, newPassword } = req.body;
    if (!currentPassword || !newPassword || newPassword.length < 6) {
        res.status(400).json({ message: "Invalid input" });
        return;
    }
    const user = await prisma_1.prisma.user.findUnique({ where: { id: req.user.id } });
    const valid = await bcryptjs_1.default.compare(currentPassword, user.password);
    if (!valid) {
        res.status(400).json({ message: "Current password is incorrect" });
        return;
    }
    const hashed = await bcryptjs_1.default.hash(newPassword, 10);
    await prisma_1.prisma.user.update({ where: { id: req.user.id }, data: { password: hashed } });
    res.json({ message: "Password changed successfully" });
});
exports.default = router;
