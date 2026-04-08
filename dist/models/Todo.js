"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Todo = void 0;
const mongoose_1 = require("mongoose");
const todoSchema = new mongoose_1.Schema({
    title: {
        type: String,
        required: true,
        trim: true,
        maxlength: 120,
    },
    description: {
        type: String,
        trim: true,
        maxlength: 600,
    },
    completed: {
        type: Boolean,
        default: false,
    },
}, {
    timestamps: true,
});
exports.Todo = (0, mongoose_1.model)("Todo", todoSchema);
//# sourceMappingURL=Todo.js.map