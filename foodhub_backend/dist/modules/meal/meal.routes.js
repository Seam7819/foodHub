"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MealRoutes = void 0;
const express_1 = require("express");
const meal_controller_1 = require("./meal.controller");
const auth_1 = require("../../middlewares/auth");
const validateRequest_1 = require("../../middlewares/validateRequest");
const meal_validation_1 = require("./meal.validation");
const router = (0, express_1.Router)();
// Public
router.get("/", meal_controller_1.MealController.getAllMeals);
router.get("/:id", meal_controller_1.MealController.getMealById);
// Provider only
router.get("/provider/my-meals", auth_1.authenticate, (0, auth_1.requireRole)("provider"), meal_controller_1.MealController.getMyMeals);
router.post("/provider/my-meals", auth_1.authenticate, (0, auth_1.requireRole)("provider"), (0, validateRequest_1.validateRequest)(meal_validation_1.createMealSchema), meal_controller_1.MealController.createMyMeal);
router.put("/provider/my-meals/:id", auth_1.authenticate, (0, auth_1.requireRole)("provider"), (0, validateRequest_1.validateRequest)(meal_validation_1.updateMealSchema), meal_controller_1.MealController.updateMyMeal);
router.delete("/provider/my-meals/:id", auth_1.authenticate, (0, auth_1.requireRole)("provider"), meal_controller_1.MealController.deleteMyMeal);
exports.MealRoutes = router;
