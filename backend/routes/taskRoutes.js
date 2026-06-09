const express = require("express");
const Task = require("../models/Task");

const router = express.Router();

router.post("/create", async (req, res) => {
  try {
    const { title, description, projectId } = req.body;

    const task = new Task({
      title,
      description,
      projectId,
    });

    await task.save();

    res.status(201).json({
      message: "Task created successfully",
      task,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

router.put("/update/:id", async (req, res) => {
  try {
    const { status } = req.body;

    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    res.status(200).json({
      message: "Task updated successfully",
      task,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

router.get("/project/:projectId", async (req, res) => {
  try {
    const tasks = await Task.find({
      projectId: req.params.projectId,
    });

    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

router.delete("/delete/:id", async (req, res) => {

    try {

        const task = await Task.findByIdAndDelete(
            req.params.id
        );

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.json({
            message: "Task deleted successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});

router.put("/edit/:id", async (req, res) => {

    try {

        const task =
            await Task.findByIdAndUpdate(
                req.params.id,
                req.body,
                { new: true }
            );

        res.json({
            message:
                "Task updated successfully",
            task
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});

module.exports = router;