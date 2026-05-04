"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.taskSchema = exports.updateTaskSchema = exports.createTaskSchema = exports.statusSchema = void 0;
const zod_1 = require("zod");
exports.statusSchema = zod_1.z.enum(["todo", "in_progress", "done"]);
exports.createTaskSchema = zod_1.z.object({
    title: zod_1.z.string().min(1, "Title is required"),
    description: zod_1.z.string().min(1, "Description is required"),
    status: exports.statusSchema.optional(),
});
exports.updateTaskSchema = zod_1.z
    .object({
    title: zod_1.z.string().min(1).optional(),
    description: zod_1.z.string().min(1).optional(),
    status: exports.statusSchema.optional(),
})
    .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be updated",
});
exports.taskSchema = zod_1.z.object({
    id: zod_1.z.string(),
    title: zod_1.z.string(),
    description: zod_1.z.string(),
    status: exports.statusSchema,
    createdAt: zod_1.z.string(),
    updatedAt: zod_1.z.string(),
});
//# sourceMappingURL=task.schema.js.map