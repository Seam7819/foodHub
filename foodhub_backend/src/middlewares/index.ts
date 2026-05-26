import { Request, Response, NextFunction, RequestHandler } from "express";

export const catchAsync = (fn: RequestHandler): RequestHandler => {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

import { Response as Res } from "express";

interface ResponseData<T> {
  statusCode: number;
  success: boolean;
  message: string;
  data: T | null;
}

export const sendResponse = <T>(res: Res, data: ResponseData<T>): Res => {
  return res.status(data.statusCode).json({
    success: data.success,
    message: data.message,
    data: data.data,
  });
};
