const express = require("express");
const Task = require("../models/Task");
const Project = require("../models/Project");
const {
  validateBody,
  validateTaskCreate,
  validateTaskEdit,
  validateTaskStatus,
  validateObjectId,
} = require("../middleware/validate");

const router = express.Router();

router.post("/create", validateBody(validateTaskCreate), async (req, res) => {
  const projectExists = await Project.exists({ _id: req.body.projectId });
  if (!projectExists) {
    return res.status(404).json({ message: "Project not found" });
  }

  const task = await Task.create({
    title: req.body.title.trim(),
    description: req.body.description?.trim() || "",
    projectId: req.body.projectId,
  });
  res.status(201).json({ message: "Task created successfully", task });
});

router.put(
  "/update/:id",
  validateObjectId("id"),
  validateBody(validateTaskStatus),
  async (req, res) => {
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true, runValidators: true }
    );
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }
    res.status(200).json({ message: "Task updated successfully", task });
  }
);

router.get(
  "/project/:projectId",
  validateObjectId("projectId"),
  async (req, res) => {
    const tasks = await Task.find({ projectId: req.params.projectId });
    res.status(200).json(tasks);
  }
);

router.delete("/delete/:id", validateObjectId("id"), async (req, res) => {
  const task = await Task.findByIdAndDelete(req.params.id);
  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }
  res.status(200).json({ message: "Task deleted successfully" });
});

router.put(
  "/edit/:id",
  validateObjectId("id"),
  validateBody(validateTaskEdit),
  async (req, res) => {
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      {
        title: req.body.title.trim(),
        description: req.body.description?.trim() || "",
      },
      { new: true, runValidators: true }
    );
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }
    res.status(200).json({ message: "Task updated successfully", task });
  }
);

module.exports = router;
