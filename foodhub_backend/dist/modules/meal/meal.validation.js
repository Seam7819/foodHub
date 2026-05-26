"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateMealSchema = exports.createMealSchema = void 0;
const zod_1 = require("zod");
exports.createMealSchema = zod_1.z.object({
    body: zod_1.z.object({
        name: zod_1.z.string().min(2, "Name required"),
        description: zod_1.z.string().min(10, "Description too short"),
        price: zod_1.z.number().min(1, "Price must be at least 1"),
        category: zod_1.z.string().min(1, "Category required"),
        image: zod_1.z.string().url().optional().or(zod_1.z.literal("")),
        isAvailable: zod_1.z.boolean().optional(),
        providerId: zod_1.z.string().optional(),
    }),
});
exports.updateMealSchema = zod_1.z.object({
    body: zod_1.z.object({
        name: zod_1.z.string().min(2).optional(),
        description: zod_1.z.string().min(10).optional(),
        price: zod_1.z.number().min(1).optional(),
        category: zod_1.z.string().optional(),
        image: zod_1.z.string().url().optional().or(zod_1.z.literal("")),
        isAvailable: zod_1.z.boolean().optional(),
    }),
});
