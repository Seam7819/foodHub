import { Response } from "express";
import { catchAsync }  from "../../middlewares/catchAsync";
import { sendResponse } from "../../middlewares/sendResponse";
import { AuthRequest }  from "../../middlewares/auth";
import { prisma }       from "../../lib/prisma";
import { MealService }  from "../meal/meal.services";

const getAllUsers = catchAsync(async (_req: AuthRequest, res: Response) => {
  const users = await prisma.user.findMany({
    select: { id: true, name: true, email: true, role: true, status: true, createdAt: true },
    orderBy: { createdAt: "desc" },
  });
  sendResponse(res, { statusCode: 200, success: true, message: "Users fetched", data: users });
});

const updateUserStatus = catchAsync(async (req: AuthRequest, res: Response) => {
  const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  if (!id) {
    sendResponse(res, { statusCode: 400, success: false, message: "Invalid user id", data: null });
    return;
  }
  const user = await prisma.user.update({
    where: { id },
    data:  { status: req.body.status },
    select: { id: true, name: true, status: true },
  });
  sendResponse(res, { statusCode: 200, success: true, message: "User updated", data: user });
});

const getAllMeals = catchAsync(async (_req: AuthRequest, res: Response) => {
  const meals = await MealService.getAllMeals({});
  sendResponse(res, { statusCode: 200, success: true, message: "All meals", data: meals });
});

const createMeal = catchAsync(async (req: AuthRequest, res: Response) => {
  const meal = await MealService.createMeal(req.body);
  sendResponse(res, { statusCode: 201, success: true, message: "Meal created", data: meal });
});

const updateMeal = catchAsync(async (req: AuthRequest, res: Response) => {
  const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  if (!id) {
    sendResponse(res, { statusCode: 400, success: false, message: "Invalid meal id", data: null });
    return;
  }
  const meal = await MealService.updateMeal(id, req.body);
  sendResponse(res, { statusCode: 200, success: true, message: "Meal updated", data: meal });
});

const deleteMeal = catchAsync(async (req: AuthRequest, res: Response) => {
  const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  if (!id) {
    sendResponse(res, { statusCode: 400, success: false, message: "Invalid meal id", data: null });
    return;
  }
  await MealService.deleteMeal(id);
  sendResponse(res, { statusCode: 200, success: true, message: "Meal deleted", data: null });
});

export const AdminController = {
  getAllUsers,
  updateUserStatus,
  getAllMeals,
  createMeal,
  updateMeal,
  deleteMeal,
};