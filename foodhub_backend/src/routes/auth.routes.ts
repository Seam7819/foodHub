import { Router, Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { z } from "zod";
import { prisma } from "../lib/prisma";
import { authenticate, AuthRequest } from "../middlewares/auth";

const router = Router();

const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
  role: z.enum(["customer", "provider"]),
  phone: z.string().optional(),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

const signToken = (user: { id: string; email: string; role: string; name: string }) =>
  jwt.sign(
    { id: user.id, email: user.email, role: user.role, name: user.name },
    process.env.JWT_SECRET!,
    { expiresIn: "7d" }
  );

// POST /api/auth/register
router.post("/register", async (req: Request, res: Response): Promise<void> => {
  const result = registerSchema.safeParse(req.body);
  if (!result.success) {
    res.status(400).json({ message: result.error.issues[0].message });
    return;
  }
  const { name, email, password, role, phone } = result.data;

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    res.status(409).json({ message: "Email already registered" });
    return;
  }

  const hashed = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({
    data: { name, email, password: hashed, role, phone },
  });

  if (role === "provider") {
    await prisma.providerProfile.create({ data: { userId: user.id } });
  }

  res.status(201).json({ message: "Account created successfully" });
});

// POST /api/auth/login
router.post("/login", async (req: Request, res: Response): Promise<void> => {
  const result = loginSchema.safeParse(req.body);
  if (!result.success) {
    res.status(400).json({ message: "Invalid input" });
    return;
  }
  const { email, password } = result.data;

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    res.status(401).json({ message: "Invalid email or password" });
    return;
  }
  if (user.status === "suspended") {
    res.status(403).json({ message: "Your account has been suspended" });
    return;
  }

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) {
    res.status(401).json({ message: "Invalid email or password" });
    return;
  }

  const token = signToken(user);
  res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
});

// GET /api/auth/me
router.get("/me", authenticate, async (req: AuthRequest, res: Response): Promise<void> => {
  const user = await prisma.user.findUnique({
    where: { id: req.user!.id },
    select: { id: true, name: true, email: true, role: true, phone: true, status: true },
  });
  res.json({ user });
});

// PATCH /api/auth/me
router.patch("/me", authenticate, async (req: AuthRequest, res: Response): Promise<void> => {
  const { name, phone } = req.body;
  const user = await prisma.user.update({
    where: { id: req.user!.id },
    data: { name, phone },
    select: { id: true, name: true, email: true, phone: true },
  });
  res.json({ user });
});

// PATCH /api/auth/change-password
router.patch("/change-password", authenticate, async (req: AuthRequest, res: Response): Promise<void> => {
  const { currentPassword, newPassword } = req.body;
  if (!currentPassword || !newPassword || newPassword.length < 6) {
    res.status(400).json({ message: "Invalid input" });
    return;
  }
  const user = await prisma.user.findUnique({ where: { id: req.user!.id } });
  const valid = await bcrypt.compare(currentPassword, user!.password);
  if (!valid) {
    res.status(400).json({ message: "Current password is incorrect" });
    return;
  }
  const hashed = await bcrypt.hash(newPassword, 10);
  await prisma.user.update({ where: { id: req.user!.id }, data: { password: hashed } });
  res.json({ message: "Password changed successfully" });
});

export default router;