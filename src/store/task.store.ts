import type { CreateTaskInput, Task, UpdateTaskInput } from "../schemas/task.schema";

const tasks: Task[] = [];

export function clearTasks(): void {
  tasks.length = 0;
}

export function getAllTasks(): Task[] {
  return [...tasks];
}

export function getTaskById(id: string): Task | undefined {
  return tasks.find((task) => task.id === id);
}

export function createTask(input: CreateTaskInput): Task {
  const timestamp = new Date().toISOString();
  const task: Task = {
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

export function updateTask(id: string, updates: UpdateTaskInput): Task | null {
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

export function deleteTask(id: string): boolean {
  const index = tasks.findIndex((task) => task.id === id);

  if (index === -1) {
    return false;
  }

  tasks.splice(index, 1);
  return true;
}
