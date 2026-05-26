"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminRoutes = void 0;
const express_1 = require("express");
const admin_controller_1 = require("./admin.controller");
const category_controller_1 = require("../category/category.controller");
const order_controller_1 = require("../order/order.controller");
const auth_1 = require("../../middlewares/auth");
const router = (0, express_1.Router)();
router.use(auth_1.authenticate, (0, auth_1.requireRole)("admin"));
// Users
router.get("/users", admin_controller_1.AdminController.getAllUsers);
router.patch("/users/:id", admin_controller_1.AdminController.updateUserStatus);
// Orders
router.get("/orders", order_controller_1.OrderController.getAllOrders);
// Meals
router.get("/meals", admin_controller_1.AdminController.getAllMeals);
router.post("/meals", admin_controller_1.AdminController.createMeal);
router.put("/meals/:id", admin_controller_1.AdminController.updateMeal);
router.delete("/meals/:id", admin_controller_1.AdminController.deleteMeal);
// Categories
router.get("/categories", category_controller_1.CategoryController.getAllCategories);
router.post("/categories", category_controller_1.CategoryController.createCategory);
router.put("/categories/:id", category_controller_1.CategoryController.updateCategory);
router.delete("/categories/:id", category_controller_1.CategoryController.deleteCategory);
exports.AdminRoutes = router;
