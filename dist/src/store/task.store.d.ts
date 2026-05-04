import type { CreateTaskInput, Task, UpdateTaskInput } from "../schemas/task.schema";
export declare function clearTasks(): void;
export declare function getAllTasks(): Task[];
export declare function getTaskById(id: string): Task | undefined;
export declare function createTask(input: CreateTaskInput): Task;
export declare function updateTask(id: string, updates: UpdateTaskInput): Task | null;
export declare function deleteTask(id: string): boolean;
//# sourceMappingURL=task.store.d.ts.map