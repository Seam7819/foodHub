import { Router, Response } from "express";
import { z } from "zod";
import { prisma } from "../lib/prisma";
import { authenticate, requireRole, AuthRequest } from "../middlewares/auth";

const router = Router();
router.use(authenticate, requireRole("provider"));

const mealSchema = z.object({
  name:        z.string().min(2),
  description: z.string().min(10),
  price:       z.number().min(1),
  category:    z.string().min(1),
  image:       z.string().url().optional().or(z.literal("")),
  isAvailable: z.boolean().optional(),
});

const getProfile = async (userId: string) => {
  const profile = await prisma.providerProfile.findUnique({ where: { userId } });
  if (!profile) throw new Error("Provider profile not found");
  return profile;
};

// GET /api/provider/meals
router.get("/meals", async (req: AuthRequest, res: Response): Promise<void> => {
  const profile = await getProfile(req.user!.id);
  const meals = await prisma.meal.findMany({
    where:   { providerId: profile.id },
    include: { category: true },
    orderBy: { createdAt: "desc" },
  });
  res.json({ meals });
});

// POST /api/provider/meals
router.post("/meals", async (req: AuthRequest, res: Response): Promise<void> => {
  const result = mealSchema.safeParse(req.body);
  if (!result.success) {
    res.status(400).json({ message: result.error.issues[0].message }); return;
  }
  const profile = await getProfile(req.user!.id);
  const { name, description, price, category, image, isAvailable } = result.data;

  let catRecord = await prisma.category.findFirst({ where: { name: { equals: category, mode: "insensitive" } } });
  if (!catRecord) catRecord = await prisma.category.create({ data: { name: category } });

  const meal = await prisma.meal.create({
    data: { name, description, price, image: image || null, isAvailable: isAvailable ?? true, providerId: profile.id, categoryId: catRecord.id },
    include: { category: true },
  });
  res.status(201).json({ meal });
});

// PUT /api/provider/meals/:id
router.put("/meals/:id", async (req: AuthRequest, res: Response): Promise<void> => {
  const result = mealSchema.safeParse(req.body);
  if (!result.success) {
    res.status(400).json({ message: result.error.issues[0].message }); return;
  }
  const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  if (!id) { res.status(400).json({ message: "Invalid meal id" }); return; }
  const profile = await getProfile(req.user!.id);
  const existing = await prisma.meal.findUnique({ where: { id } });
  if (!existing || existing.providerId !== profile.id) {
    res.status(403).json({ message: "Not your meal" }); return;
  }
  const { name, description, price, category, image, isAvailable } = result.data;
  let catRecord = await prisma.category.findFirst({ where: { name: { equals: category, mode: "insensitive" } } });
  if (!catRecord) catRecord = await prisma.category.create({ data: { name: category } });

  const meal = await prisma.meal.update({
    where: { id },
    data:  { name, description, price, image: image || null, isAvailable: isAvailable ?? true, categoryId: catRecord.id },
    include: { category: true },
  });
  res.json({ meal });
});

// DELETE /api/provider/meals/:id
router.delete("/meals/:id", async (req: AuthRequest, res: Response): Promise<void> => {
  const profile = await getProfile(req.user!.id);
  const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  if (!id) { res.status(400).json({ message: "Invalid meal id" }); return; }
  const existing = await prisma.meal.findUnique({ where: { id } });
  if (!existing || existing.providerId !== profile.id) {
    res.status(403).json({ message: "Not your meal" }); return;
  }
  await prisma.meal.delete({ where: { id } });
  res.json({ message: "Meal deleted" });
});

// GET /api/provider/orders
router.get("/orders", async (req: AuthRequest, res: Response): Promise<void> => {
  const profile = await getProfile(req.user!.id);
  const orders = await prisma.order.findMany({
    where:   { items: { some: { meal: { providerId: profile.id } } } },
    include: {
      customer: { select: { name: true, email: true, phone: true } },
      items:    { include: { meal: { select: { name: true, image: true } } } },
    },
    orderBy: { createdAt: "desc" },
  });
  res.json({ orders });
});

// PATCH /api/provider/orders/:id
router.patch("/orders/:id", async (req: AuthRequest, res: Response): Promise<void> => {
  const { status } = req.body;
  const allowed = ["PREPARING", "READY", "DELIVERED"];
  if (!allowed.includes(status)) {
    res.status(400).json({ message: "Invalid status" }); return;
  }
  const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  if (!id) { res.status(400).json({ message: "Invalid order id" }); return; }
  const order = await prisma.order.update({
    where: { id },
    data:  { status },
  });
  res.json({ order });
});

export default router;