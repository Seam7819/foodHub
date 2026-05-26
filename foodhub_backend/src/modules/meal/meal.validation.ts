import { z } from "zod";

export const createMealSchema = z.object({
  body: z.object({
    name:        z.string().min(2, "Name required"),
    description: z.string().min(10, "Description too short"),
    price:       z.number().min(1, "Price must be at least 1"),
    category:    z.string().min(1, "Category required"),
    image:       z.string().url().optional().or(z.literal("")),
    isAvailable: z.boolean().optional(),
    providerId:  z.string().optional(),
  }),
});

export const updateMealSchema = z.object({
  body: z.object({
    name:        z.string().min(2).optional(),
    description: z.string().min(10).optional(),
    price:       z.number().min(1).optional(),
    category:    z.string().optional(),
    image:       z.string().url().optional().or(z.literal("")),
    isAvailable: z.boolean().optional(),
  }),
});