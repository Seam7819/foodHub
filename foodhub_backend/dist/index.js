"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const meal_routes_1 = require("./modules/meal/meal.routes");
const provider_routes_1 = require("./modules/provider/provider.routes");
const order_routes_1 = require("./modules/order/order.routes");
const category_routes_1 = require("./modules/category/category.routes");
const admin_routes_1 = require("./modules/admin/admin.routes");
const review_routes_1 = require("./modules/review/review.routes");
dotenv_1.default.config();
const app = (0, express_1.default)();
const PORT = process.env.PORT || 5000;
app.use((0, cors_1.default)({ origin: "http://localhost:3000", credentials: true }));
app.use(express_1.default.json());
app.use("/api/meals", meal_routes_1.MealRoutes);
app.use("/api/providers", provider_routes_1.ProviderRoutes);
app.use("/api/orders", order_routes_1.OrderRoutes);
app.use("/api/categories", category_routes_1.CategoryRoutes);
app.use("/api/admin", admin_routes_1.AdminRoutes);
app.use("/api/reviews", review_routes_1.ReviewRoutes);
app.get("/api/health", (_req, res) => res.json({ status: "ok" }));
app.listen(PORT, () => {
    console.log(`🚀 FoodHub API running on http://localhost:${PORT}`);
});
