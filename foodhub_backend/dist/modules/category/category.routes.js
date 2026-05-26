"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CategoryRoutes = void 0;
const express_1 = require("express");
const category_controller_1 = require("./category.controller");
const auth_1 = require("../../middlewares/auth");
const router = (0, express_1.Router)();
// Public
router.get("/", category_controller_1.CategoryController.getAllCategories);
// Admin only
router.post("/", auth_1.authenticate, (0, auth_1.requireRole)("admin"), category_controller_1.CategoryController.createCategory);
router.put("/:id", auth_1.authenticate, (0, auth_1.requireRole)("admin"), category_controller_1.CategoryController.updateCategory);
router.delete("/:id", auth_1.authenticate, (0, auth_1.requireRole)("admin"), category_controller_1.CategoryController.deleteCategory);
exports.CategoryRoutes = router;
