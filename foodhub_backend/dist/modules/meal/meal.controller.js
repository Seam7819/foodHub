"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MealController = void 0;
const meal_services_1 = require("./meal.services");
const prisma_1 = require("../../lib/prisma");
const catchAsync_1 = require("../../middlewares/catchAsync");
const sendResponse_1 = require("../../middlewares/sendResponse");
const getAllMeals = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const meals = await meal_services_1.MealService.getAllMeals(req.query);
    (0, sendResponse_1.sendResponse)(res, { statusCode: 200, success: true, message: "Meals fetched", data: meals });
});
const getMealById = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    if (!id) {
        (0, sendResponse_1.sendResponse)(res, { statusCode: 400, success: false, message: "Invalid meal id", data: null });
        return;
    }
    const meal = await meal_services_1.MealService.getMealById(id);
    if (!meal) {
        (0, sendResponse_1.sendResponse)(res, { statusCode: 404, success: false, message: "Meal not found", data: null });
        return;
    }
    (0, sendResponse_1.sendResponse)(res, { statusCode: 200, success: true, message: "Meal fetched", data: meal });
});
// Provider: create their own meal
const createMyMeal = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const profile = await prisma_1.prisma.providerProfile.findUnique({
        where: { userId: req.user.id },
    });
    if (!profile) {
        (0, sendResponse_1.sendResponse)(res, { statusCode: 404, success: false, message: "Provider profile not found", data: null });
        return;
    }
    const meal = await meal_services_1.MealService.createMeal({ ...req.body, providerId: profile.id });
    (0, sendResponse_1.sendResponse)(res, { statusCode: 201, success: true, message: "Meal created", data: meal });
});
// Provider: update their own meal
const updateMyMeal = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    if (!id) {
        (0, sendResponse_1.sendResponse)(res, { statusCode: 400, success: false, message: "Invalid meal id", data: null });
        return;
    }
    const profile = await prisma_1.prisma.providerProfile.findUnique({ where: { userId: req.user.id } });
    const existing = await prisma_1.prisma.meal.findUnique({ where: { id } });
    if (!existing || existing.providerId !== profile?.id) {
        (0, sendResponse_1.sendResponse)(res, { statusCode: 403, success: false, message: "Not your meal", data: null });
        return;
    }
    const meal = await meal_services_1.MealService.updateMeal(id, req.body);
    (0, sendResponse_1.sendResponse)(res, { statusCode: 200, success: true, message: "Meal updated", data: meal });
});
// Provider: delete their own meal
const deleteMyMeal = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    if (!id) {
        (0, sendResponse_1.sendResponse)(res, { statusCode: 400, success: false, message: "Invalid meal id", data: null });
        return;
    }
    const profile = await prisma_1.prisma.providerProfile.findUnique({ where: { userId: req.user.id } });
    const existing = await prisma_1.prisma.meal.findUnique({ where: { id } });
    if (!existing || existing.providerId !== profile?.id) {
        (0, sendResponse_1.sendResponse)(res, { statusCode: 403, success: false, message: "Not your meal", data: null });
        return;
    }
    await meal_services_1.MealService.deleteMeal(id);
    (0, sendResponse_1.sendResponse)(res, { statusCode: 200, success: true, message: "Meal deleted", data: null });
});
// Provider: get their own meals
const getMyMeals = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const profile = await prisma_1.prisma.providerProfile.findUnique({ where: { userId: req.user.id } });
    if (!profile) {
        (0, sendResponse_1.sendResponse)(res, { statusCode: 404, success: false, message: "Profile not found", data: null });
        return;
    }
    const meals = await meal_services_1.MealService.getAllMeals({ providerId: profile.id });
    (0, sendResponse_1.sendResponse)(res, { statusCode: 200, success: true, message: "Your meals", data: meals });
});
exports.MealController = {
    getAllMeals,
    getMealById,
    createMyMeal,
    updateMyMeal,
    deleteMyMeal,
    getMyMeals,
};
