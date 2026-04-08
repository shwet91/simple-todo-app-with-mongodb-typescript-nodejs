"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteTodo = exports.updateTodo = exports.getTodoById = exports.getTodos = exports.createTodo = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const Todo_1 = require("../models/Todo");
const isValidObjectId = (id) => mongoose_1.default.Types.ObjectId.isValid(id);
const createTodo = async (req, res) => {
    try {
        const { title, description, completed } = req.body;
        if (!title) {
            res.status(400).json({ message: "title is required" });
            return;
        }
        const todo = await Todo_1.Todo.create({
            title,
            description,
            completed: completed ?? false,
        });
        res.status(201).json(todo);
    }
    catch (error) {
        res.status(500).json({ message: "failed to create todo", error });
    }
};
exports.createTodo = createTodo;
const getTodos = async (_req, res) => {
    try {
        const todos = await Todo_1.Todo.find().sort({ createdAt: -1 });
        res.status(200).json(todos);
    }
    catch (error) {
        res.status(500).json({ message: "failed to fetch todos", error });
    }
};
exports.getTodos = getTodos;
const getTodoById = async (req, res) => {
    try {
        const { id } = req.params;
        if (!isValidObjectId(id)) {
            res.status(400).json({ message: "invalid todo id" });
            return;
        }
        const todo = await Todo_1.Todo.findById(id);
        if (!todo) {
            res.status(404).json({ message: "todo not found" });
            return;
        }
        res.status(200).json(todo);
    }
    catch (error) {
        res.status(500).json({ message: "failed to fetch todo", error });
    }
};
exports.getTodoById = getTodoById;
const updateTodo = async (req, res) => {
    try {
        const { id } = req.params;
        if (!isValidObjectId(id)) {
            res.status(400).json({ message: "invalid todo id" });
            return;
        }
        const { title, description, completed } = req.body;
        const updatedTodo = await Todo_1.Todo.findByIdAndUpdate(id, { title, description, completed }, { new: true, runValidators: true });
        if (!updatedTodo) {
            res.status(404).json({ message: "todo not found" });
            return;
        }
        res.status(200).json(updatedTodo);
    }
    catch (error) {
        res.status(500).json({ message: "failed to update todo", error });
    }
};
exports.updateTodo = updateTodo;
const deleteTodo = async (req, res) => {
    try {
        const { id } = req.params;
        if (!isValidObjectId(id)) {
            res.status(400).json({ message: "invalid todo id" });
            return;
        }
        const deletedTodo = await Todo_1.Todo.findByIdAndDelete(id);
        if (!deletedTodo) {
            res.status(404).json({ message: "todo not found" });
            return;
        }
        res.status(200).json({ message: "todo deleted successfully" });
    }
    catch (error) {
        res.status(500).json({ message: "failed to delete todo", error });
    }
};
exports.deleteTodo = deleteTodo;
//# sourceMappingURL=todoController.js.map