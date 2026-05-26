"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateOrderStatusSchema = exports.createOrderSchema = void 0;
const zod_1 = require("zod");
exports.createOrderSchema = zod_1.z.object({
    body: zod_1.z.object({
        items: zod_1.z.array(zod_1.z.object({
            id: zod_1.z.string(),
            qty: zod_1.z.number().min(1),
            price: zod_1.z.number().min(0),
        })).min(1, "At least one item required"),
        deliveryAddress: zod_1.z.string().min(5, "Address required"),
        note: zod_1.z.string().optional(),
    }),
});
exports.updateOrderStatusSchema = zod_1.z.object({
    body: zod_1.z.object({
        status: zod_1.z.enum(["PREPARING", "READY", "DELIVERED", "CANCELLED"]),
    }),
});
