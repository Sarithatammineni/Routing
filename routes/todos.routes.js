const express = require("express");
const fs = require("fs");
const path = require("path");

const router = express.Router();
const dbPath = path.join(__dirname, "../db.json");

const readDB = () => JSON.parse(fs.readFileSync(dbPath, "utf-8"));
const writeDB = (data) =>
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));


router.post("/add", (req, res) => {
  const db = readDB();
  const newTodo = { id: Date.now(), ...req.body };

  db.todos.push(newTodo);
  writeDB(db);

  res.status(201).json({ message: "Todo created", todo: newTodo });
});

router.get("/", (req, res) => {
  const db = readDB();
  res.status(200).json(db.todos);
});


router.get("/:todoId", (req, res) => {
  const db = readDB();
  const todo = db.todos.find(
    (t) => t.id === Number(req.params.todoId)
  );

  if (!todo) {
    return res.status(404).json({ message: "Todo not found" });
  }

  res.status(200).json(todo);
});


router.put("/update/:todoId", (req, res) => {
  const db = readDB();
  const todoIndex = db.todos.findIndex(
    (t) => t.id === Number(req.params.todoId)
  );

  if (todoIndex === -1) {
    return res.status(404).json({ message: "Todo not found" });
  }

  db.todos[todoIndex] = {
    ...db.todos[todoIndex],
    ...req.body,
  };

  writeDB(db);
  res.status(200).json({ message: "Todo updated" });
});


router.delete("/delete/:todoId", (req, res) => {
  const db = readDB();
  const todoIndex = db.todos.findIndex(
    (t) => t.id === Number(req.params.todoId)
  );

  if (todoIndex === -1) {
    return res.status(404).json({ message: "Todo not found" });
  }

  db.todos.splice(todoIndex, 1);
  writeDB(db);

  res.status(200).json({ message: "Todo deleted" });
});

module.exports = router;
