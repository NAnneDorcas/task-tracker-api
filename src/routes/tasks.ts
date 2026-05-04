import { Router } from "express";
import { createTaskSchema, updateTaskSchema } from "../schemas/task.schema";
import {
  createTask,
  deleteTask,
  getAllTasks,
  getTaskById,
  updateTask,
} from "../store/task.store";

const router = Router();

router.get("/health", (_, res) => {
  return res.status(200).json({ status: "ok" });
});

router.post("/tasks", (req, res) => {
  const parseResult = createTaskSchema.safeParse(req.body);

  if (!parseResult.success) {
    return res.status(400).json({ error: parseResult.error.issues });
  }

  const task = createTask(parseResult.data);
  return res.status(201).json(task);
});

router.get("/tasks", (_, res) => {
  return res.status(200).json(getAllTasks());
});

router.get("/tasks/:id", (req, res) => {
  const task = getTaskById(req.params.id);

  if (!task) {
    return res.status(404).json({ error: "Task not found" });
  }

  return res.status(200).json(task);
});

router.patch("/tasks/:id", (req, res) => {
  const parseResult = updateTaskSchema.safeParse(req.body);

  if (!parseResult.success) {
    return res.status(400).json({ error: parseResult.error.issues });
  }

  const task = updateTask(req.params.id, parseResult.data);

  if (!task) {
    return res.status(404).json({ error: "Task not found" });
  }

  return res.status(200).json(task);
});

router.delete("/tasks/:id", (req, res) => {
  const deleted = deleteTask(req.params.id);

  if (!deleted) {
    return res.status(404).json({ error: "Task not found" });
  }

  return res.status(204).send();
});

export default router;
