"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReviewService = void 0;
const prisma_1 = require("../../lib/prisma");
const createReview = async (data) => {
    return prisma_1.prisma.review.create({
        data,
        include: { customer: { select: { name: true } } },
    });
};
const getMealReviews = async (mealId) => {
    return prisma_1.prisma.review.findMany({
        where: { mealId },
        include: { customer: { select: { name: true } } },
        orderBy: { createdAt: "desc" },
    });
};
exports.ReviewService = { createReview, getMealReviews };
