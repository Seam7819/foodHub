import { Request, Response } from "express";
import { catchAsync }        from "../../middlewares/catchAsync";
import { sendResponse }      from "../../middlewares/sendResponse";
import { CategoryService }   from "./category.service";

const getAllCategories = catchAsync(async (_req: Request, res: Response) => {
  const categories = await CategoryService.getAllCategories();
  sendResponse(res, { statusCode: 200, success: true, message: "Categories fetched", data: categories });
});

const createCategory = catchAsync(async (req: Request, res: Response) => {
  const existing = await (await import("../../app/DB/prisma")).prisma.category.findFirst({
    where: { name: { equals: req.body.name, mode: "insensitive" } },
  });
  if (existing) {
    sendResponse(res, { statusCode: 409, success: false, message: "Category already exists", data: null });
    return;
  }
  const category = await CategoryService.createCategory(req.body);
  sendResponse(res, { statusCode: 201, success: true, message: "Category created", data: category });
});

const updateCategory = catchAsync(async (req: Request, res: Response) => {
  const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  if (!id) {
    sendResponse(res, { statusCode: 400, success: false, message: "Invalid category id", data: null });
    return;
  }
  const category = await CategoryService.updateCategory(id, req.body);
  sendResponse(res, { statusCode: 200, success: true, message: "Category updated", data: category });
});

const deleteCategory = catchAsync(async (req: Request, res: Response) => {
  const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  if (!id) {
    sendResponse(res, { statusCode: 400, success: false, message: "Invalid category id", data: null });
    return;
  }
  await CategoryService.deleteCategory(id);
  sendResponse(res, { statusCode: 200, success: true, message: "Category deleted", data: null });
});

export const CategoryController = {
  getAllCategories,
  createCategory,
  updateCategory,
  deleteCategory,
};