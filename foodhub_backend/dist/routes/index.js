"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const meal_routes_1 = require("../modules/meal/meal.routes");
const provider_routes_1 = require("../modules/provider/provider.routes");
const order_routes_1 = require("../modules/order/order.routes");
const category_routes_1 = require("../modules/category/category.routes");
const admin_routes_1 = require("../modules/admin/admin.routes");
const review_routes_1 = require("../modules/review/review.routes");
const admin_routes_2 = __importDefault(require("./admin.routes"));
// Add these alongside your existing routes:
admin_routes_2.default.use("/api/meals", meal_routes_1.MealRoutes);
admin_routes_2.default.use("/api/providers", provider_routes_1.ProviderRoutes);
admin_routes_2.default.use("/api/orders", order_routes_1.OrderRoutes);
admin_routes_2.default.use("/api/categories", category_routes_1.CategoryRoutes);
admin_routes_2.default.use("/api/admin", admin_routes_1.AdminRoutes);
admin_routes_2.default.use("/api/reviews", review_routes_1.ReviewRoutes);
