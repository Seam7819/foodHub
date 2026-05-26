import { MealRoutes }     from "../modules/meal/meal.routes";
import { ProviderRoutes } from "../modules/provider/provider.routes";
import { OrderRoutes }    from "../modules/order/order.routes";
import { CategoryRoutes } from "../modules/category/category.routes";
import { AdminRoutes }    from "../modules/admin/admin.routes";
import { ReviewRoutes } from "../modules/review/review.routes";
import router from "./admin.routes";

// Add these alongside your existing routes:
router.use("/api/meals",      MealRoutes);
router.use("/api/providers",  ProviderRoutes);
router.use("/api/orders",     OrderRoutes);
router.use("/api/categories", CategoryRoutes);
router.use("/api/admin",      AdminRoutes);
router.use("/api/reviews", ReviewRoutes);
