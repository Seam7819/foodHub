import { Request, Response } from "express";
import { MealService }  from "./meal.services";
import { AuthRequest }  from "../../middlewares/auth";
import { prisma }       from "../../lib/prisma";
import { catchAsync }   from "../../middlewares/catchAsync";
import { sendResponse } from "../../middlewares/sendResponse";

const getAllMeals = catchAsync(async (req: Request, res: Response) => {
  const meals = await MealService.getAllMeals(req.query as Record<string, string>);
  sendResponse(res, { statusCode: 200, success: true, message: "Meals fetched", data: meals });
});

const getMealById = catchAsync(async (req: Request, res: Response) => {
  const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  if (!id) {
    sendResponse(res, { statusCode: 400, success: false, message: "Invalid meal id", data: null });
    return;
  }
  const meal = await MealService.getMealById(id);
  if (!meal) {
    sendResponse(res, { statusCode: 404, success: false, message: "Meal not found", data: null });
    return;
  }
  sendResponse(res, { statusCode: 200, success: true, message: "Meal fetched", data: meal });
});

// Provider: create their own meal
const createMyMeal = catchAsync(async (req: AuthRequest, res: Response) => {
  const profile = await prisma.providerProfile.findUnique({
    where: { userId: req.user!.id },
  });
  if (!profile) {
    sendResponse(res, { statusCode: 404, success: false, message: "Provider profile not found", data: null });
    return;
  }
  const meal = await MealService.createMeal({ ...req.body, providerId: profile.id });
  sendResponse(res, { statusCode: 201, success: true, message: "Meal created", data: meal });
});

// Provider: update their own meal
const updateMyMeal = catchAsync(async (req: AuthRequest, res: Response) => {
  const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  if (!id) {
    sendResponse(res, { statusCode: 400, success: false, message: "Invalid meal id", data: null });
    return;
  }
  const profile = await prisma.providerProfile.findUnique({ where: { userId: req.user!.id } });
  const existing = await prisma.meal.findUnique({ where: { id } });
  if (!existing || existing.providerId !== profile?.id) {
    sendResponse(res, { statusCode: 403, success: false, message: "Not your meal", data: null });
    return;
  }
  const meal = await MealService.updateMeal(id, req.body);
  sendResponse(res, { statusCode: 200, success: true, message: "Meal updated", data: meal });
});

// Provider: delete their own meal
const deleteMyMeal = catchAsync(async (req: AuthRequest, res: Response) => {
  const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  if (!id) {
    sendResponse(res, { statusCode: 400, success: false, message: "Invalid meal id", data: null });
    return;
  }
  const profile = await prisma.providerProfile.findUnique({ where: { userId: req.user!.id } });
  const existing = await prisma.meal.findUnique({ where: { id } });
  if (!existing || existing.providerId !== profile?.id) {
    sendResponse(res, { statusCode: 403, success: false, message: "Not your meal", data: null });
    return;
  }
  await MealService.deleteMeal(id);
  sendResponse(res, { statusCode: 200, success: true, message: "Meal deleted", data: null });
});

// Provider: get their own meals
const getMyMeals = catchAsync(async (req: AuthRequest, res: Response) => {
  const profile = await prisma.providerProfile.findUnique({ where: { userId: req.user!.id } });
  if (!profile) {
    sendResponse(res, { statusCode: 404, success: false, message: "Profile not found", data: null });
    return;
  }
  const meals = await MealService.getAllMeals({ providerId: profile.id });
  sendResponse(res, { statusCode: 200, success: true, message: "Your meals", data: meals });
});

export const MealController = {
  getAllMeals,
  getMealById,
  createMyMeal,
  updateMyMeal,
  deleteMyMeal,
  getMyMeals,
};