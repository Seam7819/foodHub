"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProviderController = void 0;
const catchAsync_1 = require("../../middlewares/catchAsync");
const sendResponse_1 = require("../../middlewares/sendResponse");
const provider_service_1 = require("./provider.service");
const getAllProviders = (0, catchAsync_1.catchAsync)(async (_req, res) => {
    const providers = await provider_service_1.ProviderService.getAllProviders();
    (0, sendResponse_1.sendResponse)(res, { statusCode: 200, success: true, message: "Providers fetched", data: providers });
});
const getProviderById = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    if (!id) {
        (0, sendResponse_1.sendResponse)(res, { statusCode: 400, success: false, message: "Invalid provider id", data: null });
        return;
    }
    const provider = await provider_service_1.ProviderService.getProviderById(id);
    if (!provider) {
        (0, sendResponse_1.sendResponse)(res, { statusCode: 404, success: false, message: "Provider not found", data: null });
        return;
    }
    (0, sendResponse_1.sendResponse)(res, { statusCode: 200, success: true, message: "Provider fetched", data: provider });
});
const getMyProfile = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const provider = await provider_service_1.ProviderService.getProviderByUserId(req.user.id);
    (0, sendResponse_1.sendResponse)(res, { statusCode: 200, success: true, message: "Profile fetched", data: provider });
});
const updateMyProfile = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const provider = await provider_service_1.ProviderService.updateProvider(req.user.id, req.body);
    (0, sendResponse_1.sendResponse)(res, { statusCode: 200, success: true, message: "Profile updated", data: provider });
});
exports.ProviderController = {
    getAllProviders,
    getProviderById,
    getMyProfile,
    updateMyProfile,
};
