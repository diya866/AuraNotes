const express = require("express");
const fs = require("fs");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const DATA_FILE = "./notes.json";

// GET all notes
app.get("/notes", (req, res) => {
  const data = fs.readFileSync(DATA_FILE, "utf-8");
  res.json(JSON.parse(data));
});

// POST new note
app.post("/notes", (req, res) => {
  const { text } = req.body;

  const data = JSON.parse(fs.readFileSync(DATA_FILE, "utf-8"));

  const newNote = {
    id: Date.now(),
    text,
    createdAt: new Date()
  };

  data.unshift(newNote);
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));

  res.status(201).json(newNote);
});

// START SERVER
app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});
