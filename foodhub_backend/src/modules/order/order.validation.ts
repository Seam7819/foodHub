import { z } from "zod";

export const createOrderSchema = z.object({
  body: z.object({
    items: z.array(z.object({
      id:    z.string(),
      qty:   z.number().min(1),
      price: z.number().min(0),
    })).min(1, "At least one item required"),
    deliveryAddress: z.string().min(5, "Address required"),
    note: z.string().optional(),
  }),
});

export const updateOrderStatusSchema = z.object({
  body: z.object({
    status: z.enum(["PREPARING", "READY", "DELIVERED", "CANCELLED"]),
  }),
});