import { Router } from "express";
import { AdminController }  from "./admin.controller";
import { CategoryController } from "../category/category.controller";
import { OrderController }  from "../order/order.controller";
import { authenticate, requireRole } from "../../middlewares/auth";

const router = Router();
router.use(authenticate, requireRole("admin"));

// Users
router.get("/users",       AdminController.getAllUsers);
router.patch("/users/:id", AdminController.updateUserStatus);

// Orders
router.get("/orders", OrderController.getAllOrders);

// Meals
router.get("/meals",       AdminController.getAllMeals);
router.post("/meals",      AdminController.createMeal);
router.put("/meals/:id",   AdminController.updateMeal);
router.delete("/meals/:id",AdminController.deleteMeal);

// Categories
router.get("/categories",       CategoryController.getAllCategories);
router.post("/categories",      CategoryController.createCategory);
router.put("/categories/:id",   CategoryController.updateCategory);
router.delete("/categories/:id",CategoryController.deleteCategory);

export const AdminRoutes = router;