import express from "express";

import {
  createTask,
  getTasks,
  updateTask,
  deleteTask
} from "../controllers/task.controller.js";

const router = express.Router();


router.post("/projects/:projectId/tasks", createTask);


router.get("/projects/:projectId/tasks", getTasks);


router.put("/tasks/:id", updateTask);

router.delete("/tasks/:id", deleteTask);


export default router;