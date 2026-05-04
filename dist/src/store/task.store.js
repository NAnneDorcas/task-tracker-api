"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.clearTasks = clearTasks;
exports.getAllTasks = getAllTasks;
exports.getTaskById = getTaskById;
exports.createTask = createTask;
exports.updateTask = updateTask;
exports.deleteTask = deleteTask;
const tasks = [];
function clearTasks() {
    tasks.length = 0;
}
function getAllTasks() {
    return [...tasks];
}
function getTaskById(id) {
    return tasks.find((task) => task.id === id);
}
function createTask(input) {
    const timestamp = new Date().toISOString();
    const task = {
        id: crypto.randomUUID(),
        title: input.title,
        description: input.description,
        status: input.status ?? "todo",
        createdAt: timestamp,
        updatedAt: timestamp,
    };
    tasks.push(task);
    return task;
}
function updateTask(id, updates) {
    const task = getTaskById(id);
    if (!task) {
        return null;
    }
    if (updates.title !== undefined) {
        task.title = updates.title;
    }
    if (updates.description !== undefined) {
        task.description = updates.description;
    }
    if (updates.status !== undefined) {
        task.status = updates.status;
    }
    task.updatedAt = new Date().toISOString();
    return task;
}
function deleteTask(id) {
    const index = tasks.findIndex((task) => task.id === id);
    if (index === -1) {
        return false;
    }
    tasks.splice(index, 1);
    return true;
}
//# sourceMappingURL=task.store.js.map