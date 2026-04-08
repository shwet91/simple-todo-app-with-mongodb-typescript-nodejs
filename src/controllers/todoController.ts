import { Request, Response } from "express";
import mongoose from "mongoose";
import { Todo } from "../models/Todo";

const isValidObjectId = (id: string): boolean =>
  mongoose.Types.ObjectId.isValid(id);

export const createTodo = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const { title, description, completed } = req.body as {
      title?: string;
      description?: string;
      completed?: boolean;
    };

    if (!title) {
      res.status(400).json({ message: "title is required" });
      return;
    }

    const todo = await Todo.create({
      title,
      description,
      completed: completed ?? false,
    });

    res.status(201).json(todo);
  } catch (error) {
    res.status(500).json({ message: "failed to create todo", error });
  }
};

export const getTodos = async (_req: Request, res: Response): Promise<void> => {
  try {
    const todos = await Todo.find().sort({ createdAt: -1 });
    res.status(200).json(todos);
  } catch (error) {
    res.status(500).json({ message: "failed to fetch todos", error });
  }
};

export const getTodoById = async (
  req: Request<{ id: string }>,
  res: Response,
): Promise<void> => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      res.status(400).json({ message: "invalid todo id" });
      return;
    }

    const todo = await Todo.findById(id);

    if (!todo) {
      res.status(404).json({ message: "todo not found" });
      return;
    }

    res.status(200).json(todo);
  } catch (error) {
    res.status(500).json({ message: "failed to fetch todo", error });
  }
};

export const updateTodo = async (
  req: Request<{ id: string }>,
  res: Response,
): Promise<void> => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      res.status(400).json({ message: "invalid todo id" });
      return;
    }

    const { title, description, completed } = req.body as {
      title?: string;
      description?: string;
      completed?: boolean;
    };

    const updatedTodo = await Todo.findByIdAndUpdate(
      id,
      { title, description, completed },
      { new: true, runValidators: true },
    );

    if (!updatedTodo) {
      res.status(404).json({ message: "todo not found" });
      return;
    }

    res.status(200).json(updatedTodo);
  } catch (error) {
    res.status(500).json({ message: "failed to update todo", error });
  }
};

export const deleteTodo = async (
  req: Request<{ id: string }>,
  res: Response,
): Promise<void> => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      res.status(400).json({ message: "invalid todo id" });
      return;
    }

    const deletedTodo = await Todo.findByIdAndDelete(id);

    if (!deletedTodo) {
      res.status(404).json({ message: "todo not found" });
      return;
    }

    res.status(200).json({ message: "todo deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "failed to delete todo", error });
  }
};
