"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const geminiController_1 = require("../controllers/geminiController");
const router = (0, express_1.Router)();
router.post("/gemini", geminiController_1.generateGeminiResponse);
exports.default = router;
//# sourceMappingURL=geminiRoutes.js.map