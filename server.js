const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 7000;

app.use(express.json());
app.use(express.static("public"));

const filePath = path.join(__dirname, "data", "books.json");

// create file if not exists
if (!fs.existsSync(filePath)) {
  fs.writeFileSync(filePath, JSON.stringify([]));
}

// GET books
app.get("/api/books", (req, res) => {
  const data = JSON.parse(fs.readFileSync(filePath));
  res.json(data);
});

// ADD book
app.post("/api/books", (req, res) => {
  const data = JSON.parse(fs.readFileSync(filePath));
  data.push(req.body);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
  res.json({ message: "Book saved" });
});

// START server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
