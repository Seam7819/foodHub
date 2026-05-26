import { Router, Request, Response } from "express";
import { prisma } from "../lib/prisma";

const router = Router();

const mealInclude = {
  provider: { select: { id: true, userId: true, user: { select: { name: true } } } },
  category: { select: { id: true, name: true, emoji: true } },
  reviews:  { include: { customer: { select: { name: true } } } },
};

// GET /api/meals
router.get("/", async (req: Request, res: Response): Promise<void> => {
  const { category, search, providerId } = req.query as Record<string, string>;
  const meals = await prisma.meal.findMany({
    where: {
      isAvailable: true,
      ...(category   && { category: { name: category } }),
      ...(providerId && { providerId }),
      ...(search     && {
        OR: [
          { name:        { contains: search, mode: "insensitive" } },
          { description: { contains: search, mode: "insensitive" } },
        ],
      }),
    },
    include: mealInclude,
    orderBy: { createdAt: "desc" },
  });
  res.json({ meals });
});

// GET /api/meals/:id
router.get("/:id", async (req: Request, res: Response): Promise<void> => {
  const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  if (!id) { res.status(400).json({ message: "Invalid meal id" }); return; }
  const meal = await prisma.meal.findUnique({
    where: { id },
    include: mealInclude,
  });
  if (!meal) { res.status(404).json({ message: "Meal not found" }); return; }
  res.json({ meal });
});

// GET /api/providers
router.get("/../providers", async (_req: Request, res: Response): Promise<void> => {
  const providers = await prisma.providerProfile.findMany({
    include: {
      user: { select: { id: true, name: true, email: true } },
      meals: { where: { isAvailable: true }, take: 3 },
      _count: { select: { meals: true } },
    },
  });
  res.json({ providers });
});

// GET /api/providers/:id
router.get("/../providers/:id", async (req: Request, res: Response): Promise<void> => {
  const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  if (!id) { res.status(400).json({ message: "Invalid provider id" }); return; }
  const provider = await prisma.providerProfile.findUnique({
    where: { id },
    include: {
      user:  { select: { id: true, name: true, email: true } },
      meals: { where: { isAvailable: true }, include: { category: true } },
    },
  });
  if (!provider) { res.status(404).json({ message: "Provider not found" }); return; }
  res.json({ provider });
});

export default router;