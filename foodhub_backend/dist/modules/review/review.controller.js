"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReviewController = void 0;
const catchAsync_1 = require("../../middlewares/catchAsync");
const sendResponse_1 = require("../../middlewares/sendResponse");
const review_service_1 = require("./review.service");
const createReview = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const { mealId, rating, comment } = req.body;
    if (!mealId || !rating || rating < 1 || rating > 5) {
        (0, sendResponse_1.sendResponse)(res, { statusCode: 400, success: false, message: "mealId and rating (1-5) required", data: null });
        return;
    }
    const review = await review_service_1.ReviewService.createReview({
        customerId: req.user.id, mealId, rating, comment,
    });
    (0, sendResponse_1.sendResponse)(res, { statusCode: 201, success: true, message: "Review submitted", data: review });
});
const getMealReviews = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const mealId = Array.isArray(req.params.mealId) ? req.params.mealId[0] : req.params.mealId;
    if (!mealId) {
        (0, sendResponse_1.sendResponse)(res, { statusCode: 400, success: false, message: "Invalid meal id", data: null });
        return;
    }
    const reviews = await review_service_1.ReviewService.getMealReviews(mealId);
    (0, sendResponse_1.sendResponse)(res, { statusCode: 200, success: true, message: "Reviews fetched", data: reviews });
});
exports.ReviewController = { createReview, getMealReviews };
