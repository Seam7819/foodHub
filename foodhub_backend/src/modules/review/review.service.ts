import { prisma } from "../../lib/prisma";

const createReview = async (data: {
  customerId: string; mealId: string; rating: number; comment?: string;
}) => {
  return prisma.review.create({
    data,
    include: { customer: { select: { name: true } } },
  });
};

const getMealReviews = async (mealId: string) => {
  return prisma.review.findMany({
    where:   { mealId },
    include: { customer: { select: { name: true } } },
    orderBy: { createdAt: "desc" },
  });
};

export const ReviewService = { createReview, getMealReviews };