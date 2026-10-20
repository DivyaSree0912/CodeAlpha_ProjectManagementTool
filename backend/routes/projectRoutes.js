const express = require("express");
const Project = require("../models/Project");
const Task = require("../models/Task");
const {
  validateBody,
  validateProject,
  validateObjectId,
} = require("../middleware/validate");

const router = express.Router();

router.post("/create", validateBody(validateProject), async (req, res) => {
  const project = await Project.create({
    title: req.body.title.trim(),
    description: req.body.description.trim(),
  });
  res.status(201).json({
    message: "Project created successfully",
    project,
  });
});

router.get("/", async (req, res) => {
  const projects = await Project.find();
  res.status(200).json(projects);
});

router.put(
  "/update/:id",
  validateObjectId("id"),
  validateBody(validateProject),
  async (req, res) => {
    const project = await Project.findByIdAndUpdate(
      req.params.id,
      {
        title: req.body.title.trim(),
        description: req.body.description.trim(),
      },
      { new: true, runValidators: true }
    );
    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }
    res.status(200).json({ message: "Project updated successfully", project });
  }
);

router.delete("/delete/:id", validateObjectId("id"), async (req, res) => {
  const project = await Project.findByIdAndDelete(req.params.id);
  if (!project) {
    return res.status(404).json({ message: "Project not found" });
  }
  await Task.deleteMany({ projectId: project._id });
  res.status(200).json({ message: "Project deleted successfully" });
});

module.exports = router;