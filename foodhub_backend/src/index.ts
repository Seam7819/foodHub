import { Router } from "express";
import authRoutes from "./routes/auth.routes";
import mealRoutes from "./routes/meal.routes";
import orderRoutes from "./routes/order.routes";
import providerRoutes from "./routes/provider.routes";
import AdminRoutes from "./routes/admin.routes";


const router = Router();

router.use("/api/auth",      authRoutes);
router.use("/api/meals",     mealRoutes);
router.use("/api/orders",    orderRoutes);
router.use("/api/providers", providerRoutes);
router.use("/api/admin",     AdminRoutes);


export default router;