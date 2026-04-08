import express, { Request, Response } from "express";
import todoRoutes from "./routes/todoRoutes";
import geminiRoutes from "./routes/geminiRoutes";

const app = express();

app.use(express.json());

app.get("/", (_req: Request, res: Response) => {
  res.send("Todo API is running");
});

app.use("/api/todos", todoRoutes);
app.use("/api", geminiRoutes);

export default app;
