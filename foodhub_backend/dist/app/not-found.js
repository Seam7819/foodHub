"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = NotFound;
const link_1 = __importDefault(require("next/link"));
function NotFound() {
    return (<div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="text-center">
        <div className="text-8xl mb-6">🍽️</div>
        <h1 className="text-6xl font-extrabold text-gray-900 mb-2">404</h1>
        <h2 className="text-2xl font-bold text-gray-700 mb-3">Page not found</h2>
        <p className="text-gray-500 mb-8 max-w-sm mx-auto">
          Looks like this page went out for delivery and never came back.
        </p>
        <div className="flex gap-3 justify-center flex-wrap">
          <link_1.default href="/" className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-xl transition">
            Go Home
          </link_1.default>
          <link_1.default href="/meals" className="border border-gray-200 hover:border-gray-300 text-gray-700 font-semibold px-6 py-3 rounded-xl transition">
            Browse Meals
          </link_1.default>
        </div>
      </div>
    </div>);
}
