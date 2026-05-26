"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminController = void 0;
const catchAsync_1 = require("../../middlewares/catchAsync");
const sendResponse_1 = require("../../middlewares/sendResponse");
const prisma_1 = require("../../lib/prisma");
const meal_services_1 = require("../meal/meal.services");
const getAllUsers = (0, catchAsync_1.catchAsync)(async (_req, res) => {
    const users = await prisma_1.prisma.user.findMany({
        select: { id: true, name: true, email: true, role: true, status: true, createdAt: true },
        orderBy: { createdAt: "desc" },
    });
    (0, sendResponse_1.sendResponse)(res, { statusCode: 200, success: true, message: "Users fetched", data: users });
});
const updateUserStatus = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    if (!id) {
        (0, sendResponse_1.sendResponse)(res, { statusCode: 400, success: false, message: "Invalid user id", data: null });
        return;
    }
    const user = await prisma_1.prisma.user.update({
        where: { id },
        data: { status: req.body.status },
        select: { id: true, name: true, status: true },
    });
    (0, sendResponse_1.sendResponse)(res, { statusCode: 200, success: true, message: "User updated", data: user });
});
const getAllMeals = (0, catchAsync_1.catchAsync)(async (_req, res) => {
    const meals = await meal_services_1.MealService.getAllMeals({});
    (0, sendResponse_1.sendResponse)(res, { statusCode: 200, success: true, message: "All meals", data: meals });
});
const createMeal = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const meal = await meal_services_1.MealService.createMeal(req.body);
    (0, sendResponse_1.sendResponse)(res, { statusCode: 201, success: true, message: "Meal created", data: meal });
});
const updateMeal = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    if (!id) {
        (0, sendResponse_1.sendResponse)(res, { statusCode: 400, success: false, message: "Invalid meal id", data: null });
        return;
    }
    const meal = await meal_services_1.MealService.updateMeal(id, req.body);
    (0, sendResponse_1.sendResponse)(res, { statusCode: 200, success: true, message: "Meal updated", data: meal });
});
const deleteMeal = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    if (!id) {
        (0, sendResponse_1.sendResponse)(res, { statusCode: 400, success: false, message: "Invalid meal id", data: null });
        return;
    }
    await meal_services_1.MealService.deleteMeal(id);
    (0, sendResponse_1.sendResponse)(res, { statusCode: 200, success: true, message: "Meal deleted", data: null });
});
exports.AdminController = {
    getAllUsers,
    updateUserStatus,
    getAllMeals,
    createMeal,
    updateMeal,
    deleteMeal,
};
