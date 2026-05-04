"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const supertest_1 = __importDefault(require("supertest"));
const app_1 = __importDefault(require("../src/app"));
const task_store_1 = require("../src/store/task.store");
describe("Task Tracker API", () => {
    beforeEach(() => {
        (0, task_store_1.clearTasks)();
    });
    it("should return API health", async () => {
        const response = await (0, supertest_1.default)(app_1.default).get("/health");
        expect(response.status).toBe(200);
        expect(response.body).toEqual({ status: "ok" });
    });
    it("should create a task", async () => {
        const payload = { title: "Test task", description: "Example description" };
        const response = await (0, supertest_1.default)(app_1.default).post("/tasks").send(payload);
        expect(response.status).toBe(201);
        expect(response.body).toMatchObject({
            title: payload.title,
            description: payload.description,
            status: "todo",
        });
        expect(response.body.id).toBeDefined();
        expect(response.body.createdAt).toBeDefined();
        expect(response.body.updatedAt).toBeDefined();
    });
    it("should fail when title is missing", async () => {
        const response = await (0, supertest_1.default)(app_1.default)
            .post("/tasks")
            .send({ description: "Missing title" });
        expect(response.status).toBe(400);
        expect(response.body).toHaveProperty("error");
    });
    it("should list tasks", async () => {
        await (0, supertest_1.default)(app_1.default).post("/tasks").send({ title: "List task", description: "Task body" });
        const response = await (0, supertest_1.default)(app_1.default).get("/tasks");
        expect(response.status).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);
        expect(response.body).toHaveLength(1);
    });
    it("should return a task by id", async () => {
        const createResponse = await (0, supertest_1.default)(app_1.default)
            .post("/tasks")
            .send({ title: "Get task", description: "Detail" });
        const response = await (0, supertest_1.default)(app_1.default).get(`/tasks/${createResponse.body.id}`);
        expect(response.status).toBe(200);
        expect(response.body.id).toBe(createResponse.body.id);
    });
    it("should update task status", async () => {
        const createResponse = await (0, supertest_1.default)(app_1.default)
            .post("/tasks")
            .send({ title: "Update task", description: "Before update" });
        const response = await (0, supertest_1.default)(app_1.default)
            .patch(`/tasks/${createResponse.body.id}`)
            .send({ status: "in_progress" });
        expect(response.status).toBe(200);
        expect(response.body.status).toBe("in_progress");
        expect(response.body.updatedAt).not.toBe(createResponse.body.updatedAt);
    });
    it("should delete a task", async () => {
        const createResponse = await (0, supertest_1.default)(app_1.default)
            .post("/tasks")
            .send({ title: "Delete task", description: "Remove me" });
        const response = await (0, supertest_1.default)(app_1.default).delete(`/tasks/${createResponse.body.id}`);
        expect(response.status).toBe(204);
        const verifyResponse = await (0, supertest_1.default)(app_1.default).get(`/tasks/${createResponse.body.id}`);
        expect(verifyResponse.status).toBe(404);
    });
    it("should reject invalid task status", async () => {
        const createResponse = await (0, supertest_1.default)(app_1.default)
            .post("/tasks")
            .send({ title: "Invalid task", description: "Invalid" });
        const response = await (0, supertest_1.default)(app_1.default)
            .patch(`/tasks/${createResponse.body.id}`)
            .send({ status: "broken" });
        expect(response.status).toBe(400);
        expect(response.body).toHaveProperty("error");
    });
    it("should return 404 for unknown task id", async () => {
        const response = await (0, supertest_1.default)(app_1.default).get("/tasks/unknown-id");
        expect(response.status).toBe(404);
    });
});
//# sourceMappingURL=tasks.test.js.map