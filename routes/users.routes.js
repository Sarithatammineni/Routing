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
  const newUser = { id: Date.now(), ...req.body };

  db.users.push(newUser);
  writeDB(db);

  res.status(201).json({ message: "User created", user: newUser });
});


router.get("/", (req, res) => {
  const db = readDB();
  res.status(200).json(db.users);
});


router.get("/:userId", (req, res) => {
  const db = readDB();
  const user = db.users.find(
    (u) => u.id === Number(req.params.userId)
  );

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.status(200).json(user);
});


router.put("/update/:userId", (req, res) => {
  const db = readDB();
  const userIndex = db.users.findIndex(
    (u) => u.id === Number(req.params.userId)
  );

  if (userIndex === -1) {
    return res.status(404).json({ message: "User not found" });
  }

  db.users[userIndex] = {
    ...db.users[userIndex],
    ...req.body,
  };

  writeDB(db);
  res.status(200).json({ message: "User updated" });
});


router.delete("/delete/:userId", (req, res) => {
  const db = readDB();
  const userIndex = db.users.findIndex(
    (u) => u.id === Number(req.params.userId)
  );

  if (userIndex === -1) {
    return res.status(404).json({ message: "User not found" });
  }

  db.users.splice(userIndex, 1);
  writeDB(db);

  res.status(200).json({ message: "User deleted" });
});

module.exports = router;
