import { Router } from "express";
import { MealController }  from "./meal.controller";
import { authenticate, requireRole } from "../../middlewares/auth";
import { validateRequest }  from "../../middlewares/validateRequest";
import { createMealSchema, updateMealSchema } from "./meal.validation";

const router = Router();

// Public
router.get("/",    MealController.getAllMeals);
router.get("/:id", MealController.getMealById);

// Provider only
router.get(   "/provider/my-meals", authenticate, requireRole("provider"), MealController.getMyMeals);
router.post(  "/provider/my-meals", authenticate, requireRole("provider"), validateRequest(createMealSchema), MealController.createMyMeal);
router.put(   "/provider/my-meals/:id", authenticate, requireRole("provider"), validateRequest(updateMealSchema), MealController.updateMyMeal);
router.delete("/provider/my-meals/:id", authenticate, requireRole("provider"), MealController.deleteMyMeal);

export const MealRoutes = router;