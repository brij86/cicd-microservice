const express = require("express");
const app = express();

const PORT = 3000;

app.get("/health", (req, res) => {
  res.send("OK");
});

app.get("/", (req, res) => {
  res.send("Hello from CI/CD pipeline!");
});

app.listen(PORT, () => {
  console.log(`App running on port ${PORT}`);
});
