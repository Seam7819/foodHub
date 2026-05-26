"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendResponse = exports.catchAsync = void 0;
const catchAsync = (fn) => {
    return (req, res, next) => {
        Promise.resolve(fn(req, res, next)).catch(next);
    };
};
exports.catchAsync = catchAsync;
const sendResponse = (res, data) => {
    return res.status(data.statusCode).json({
        success: data.success,
        message: data.message,
        data: data.data,
    });
};
exports.sendResponse = sendResponse;
