"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const todoRoutes_1 = __importDefault(require("./routes/todoRoutes"));
const geminiRoutes_1 = __importDefault(require("./routes/geminiRoutes"));
const app = (0, express_1.default)();
app.use(express_1.default.json());
app.get("/", (_req, res) => {
    res.send("Todo API is running");
});
app.use("/api/todos", todoRoutes_1.default);
app.use("/api", geminiRoutes_1.default);
exports.default = app;
//# sourceMappingURL=app.js.map