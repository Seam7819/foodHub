import { Response } from "express";
import { catchAsync }    from "../../middlewares/catchAsync";
import { sendResponse }  from "../../middlewares/sendResponse";
import { ReviewService } from "./review.service";
import { AuthRequest }   from "../../middlewares/auth";

const createReview = catchAsync(async (req: AuthRequest, res: Response) => {
  const { mealId, rating, comment } = req.body;
  if (!mealId || !rating || rating < 1 || rating > 5) {
    sendResponse(res, { statusCode: 400, success: false, message: "mealId and rating (1-5) required", data: null });
    return;
  }
  const review = await ReviewService.createReview({
    customerId: req.user!.id, mealId, rating, comment,
  });
  sendResponse(res, { statusCode: 201, success: true, message: "Review submitted", data: review });
});

const getMealReviews = catchAsync(async (req: AuthRequest, res: Response) => {
  const mealId = Array.isArray(req.params.mealId) ? req.params.mealId[0] : req.params.mealId;
  if (!mealId) {
    sendResponse(res, { statusCode: 400, success: false, message: "Invalid meal id", data: null });
    return;
  }
  const reviews = await ReviewService.getMealReviews(mealId);
  sendResponse(res, { statusCode: 200, success: true, message: "Reviews fetched", data: reviews });
});

export const ReviewController = { createReview, getMealReviews };