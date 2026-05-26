import { Router } from "express";
import { CategoryController } from "./category.controller";
import { authenticate, requireRole } from "../../middlewares/auth";

const router = Router();

// Public
router.get("/", CategoryController.getAllCategories);

// Admin only
router.post(  "/",    authenticate, requireRole("admin"), CategoryController.createCategory);
router.put(   "/:id", authenticate, requireRole("admin"), CategoryController.updateCategory);
router.delete("/:id", authenticate, requireRole("admin"), CategoryController.deleteCategory);

export const CategoryRoutes = router;