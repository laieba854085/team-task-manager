const router = require("express").Router();
const Task = require("../models/Task");

// Create Task
router.post("/", async (req, res) => {
  const task = new Task(req.body);
  await task.save();
  res.json(task);
});

// Get Tasks
router.get("/", async (req, res) => {
  const tasks = await Task.find();
  res.json(tasks);
});

// Update Status
router.put("/:id", async (req, res) => {
  await Task.findByIdAndUpdate(req.params.id, {
    status: req.body.status
  });
  res.json({ message: "Updated" });
});

module.exports = router;