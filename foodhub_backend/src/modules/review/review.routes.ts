import { Router } from "express";
import { ReviewController } from "./review.controller";
import { authenticate, requireRole } from "../../middlewares/auth";

const router = Router();
router.get("/:mealId",  ReviewController.getMealReviews);
router.post("/", authenticate, requireRole("customer"), ReviewController.createReview);

export const ReviewRoutes = router;