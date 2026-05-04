import express from "express";
import tasksRouter from "./routes/tasks";

const app = express();

app.use(express.json());
app.use(tasksRouter);

app.use((_, res) => {
  res.status(404).json({ error: "Not Found" });
});

export default app;
