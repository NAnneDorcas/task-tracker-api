import app from "./app";

const port = process.env.PORT ? Number(process.env.PORT) : 3000;

app.listen(port, () => {
  console.log(`Task Tracker API listening on http://localhost:${port}`);
});
