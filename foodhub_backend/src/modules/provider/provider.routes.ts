import { Router } from "express";
import { ProviderController } from "./provider.controller";
import { authenticate, requireRole } from "../../middlewares/auth";

const router = Router();

router.get("/",           ProviderController.getAllProviders);
router.get("/:id",        ProviderController.getProviderById);
router.get("/me/profile", authenticate, requireRole("provider"), ProviderController.getMyProfile);
router.patch("/me/profile", authenticate, requireRole("provider"), ProviderController.updateMyProfile);

export const ProviderRoutes = router;