"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.CategoryController = void 0;
const catchAsync_1 = require("../../middlewares/catchAsync");
const sendResponse_1 = require("../../middlewares/sendResponse");
const category_service_1 = require("./category.service");
const getAllCategories = (0, catchAsync_1.catchAsync)(async (_req, res) => {
    const categories = await category_service_1.CategoryService.getAllCategories();
    (0, sendResponse_1.sendResponse)(res, { statusCode: 200, success: true, message: "Categories fetched", data: categories });
});
const createCategory = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const existing = await (await Promise.resolve().then(() => __importStar(require("../../app/DB/prisma")))).prisma.category.findFirst({
        where: { name: { equals: req.body.name, mode: "insensitive" } },
    });
    if (existing) {
        (0, sendResponse_1.sendResponse)(res, { statusCode: 409, success: false, message: "Category already exists", data: null });
        return;
    }
    const category = await category_service_1.CategoryService.createCategory(req.body);
    (0, sendResponse_1.sendResponse)(res, { statusCode: 201, success: true, message: "Category created", data: category });
});
const updateCategory = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    if (!id) {
        (0, sendResponse_1.sendResponse)(res, { statusCode: 400, success: false, message: "Invalid category id", data: null });
        return;
    }
    const category = await category_service_1.CategoryService.updateCategory(id, req.body);
    (0, sendResponse_1.sendResponse)(res, { statusCode: 200, success: true, message: "Category updated", data: category });
});
const deleteCategory = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    if (!id) {
        (0, sendResponse_1.sendResponse)(res, { statusCode: 400, success: false, message: "Invalid category id", data: null });
        return;
    }
    await category_service_1.CategoryService.deleteCategory(id);
    (0, sendResponse_1.sendResponse)(res, { statusCode: 200, success: true, message: "Category deleted", data: null });
});
exports.CategoryController = {
    getAllCategories,
    createCategory,
    updateCategory,
    deleteCategory,
};
