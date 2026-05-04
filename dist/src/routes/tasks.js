"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const task_schema_1 = require("../schemas/task.schema");
const task_store_1 = require("../store/task.store");
const router = (0, express_1.Router)();
router.get("/health", (_, res) => {
    return res.status(200).json({ status: "ok" });
});
router.post("/tasks", (req, res) => {
    const parseResult = task_schema_1.createTaskSchema.safeParse(req.body);
    if (!parseResult.success) {
        return res.status(400).json({ error: parseResult.error.issues });
    }
    const task = (0, task_store_1.createTask)(parseResult.data);
    return res.status(201).json(task);
});
router.get("/tasks", (_, res) => {
    return res.status(200).json((0, task_store_1.getAllTasks)());
});
router.get("/tasks/:id", (req, res) => {
    const task = (0, task_store_1.getTaskById)(req.params.id);
    if (!task) {
        return res.status(404).json({ error: "Task not found" });
    }
    return res.status(200).json(task);
});
router.patch("/tasks/:id", (req, res) => {
    const parseResult = task_schema_1.updateTaskSchema.safeParse(req.body);
    if (!parseResult.success) {
        return res.status(400).json({ error: parseResult.error.issues });
    }
    const task = (0, task_store_1.updateTask)(req.params.id, parseResult.data);
    if (!task) {
        return res.status(404).json({ error: "Task not found" });
    }
    return res.status(200).json(task);
});
router.delete("/tasks/:id", (req, res) => {
    const deleted = (0, task_store_1.deleteTask)(req.params.id);
    if (!deleted) {
        return res.status(404).json({ error: "Task not found" });
    }
    return res.status(204).send();
});
exports.default = router;
//# sourceMappingURL=tasks.js.map