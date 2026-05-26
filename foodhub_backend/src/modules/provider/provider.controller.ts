import { Request, Response } from "express";
import { catchAsync }       from "../../middlewares/catchAsync";
import { sendResponse }     from "../../middlewares/sendResponse";
import { ProviderService }  from "./provider.service";
import { AuthRequest }      from "../../middlewares/auth";

const getAllProviders = catchAsync(async (_req: Request, res: Response) => {
  const providers = await ProviderService.getAllProviders();
  sendResponse(res, { statusCode: 200, success: true, message: "Providers fetched", data: providers });
});

const getProviderById = catchAsync(async (req: Request, res: Response) => {
  const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  if (!id) {
    sendResponse(res, { statusCode: 400, success: false, message: "Invalid provider id", data: null });
    return;
  }
  const provider = await ProviderService.getProviderById(id);
  if (!provider) {
    sendResponse(res, { statusCode: 404, success: false, message: "Provider not found", data: null });
    return;
  }
  sendResponse(res, { statusCode: 200, success: true, message: "Provider fetched", data: provider });
});

const getMyProfile = catchAsync(async (req: AuthRequest, res: Response) => {
  const provider = await ProviderService.getProviderByUserId(req.user!.id);
  sendResponse(res, { statusCode: 200, success: true, message: "Profile fetched", data: provider });
});

const updateMyProfile = catchAsync(async (req: AuthRequest, res: Response) => {
  const provider = await ProviderService.updateProvider(req.user!.id, req.body);
  sendResponse(res, { statusCode: 200, success: true, message: "Profile updated", data: provider });
});

export const ProviderController = {
  getAllProviders,
  getProviderById,
  getMyProfile,
  updateMyProfile,
};