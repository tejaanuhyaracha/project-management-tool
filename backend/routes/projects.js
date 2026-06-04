const express = require("express");
const router = express.Router();
const Project = require("../models/Project");

// ➕ ADD TASK
router.post("/:projectId/tasks", async (req, res) => {
  try {
    const { projectId } = req.params;
    const { name } = req.body;

    const project = await Project.findById(projectId);

    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    const newTask = {
      name
    };

    project.tasks.push(newTask);

    await project.save();

    res.json(project);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});