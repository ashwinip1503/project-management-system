import Task from "../models/task.model.js";

export const createTask = async (req, res) => {

  try {

    const { title, description, status, priority, due_date } = req.body;

    const { projectId } = req.params;

    if (!title) {
      return res.status(400).json({
        message: "Task title is required"
      });
    }

    const task = new Task({
      project_id: projectId,
      title,
      description,
      status,
      priority,
      due_date
    });

    await task.save();

    res.status(201).json(task);

  } catch (error) {

    res.status(500).json({
      message: "Server error"
    });

  }

};


export const getTasks = async (req, res) => {

  try {

    const { projectId } = req.params;
    const { status, priority, sort } = req.query;

    let filter = { project_id: projectId };

    if (status) {
      filter.status = status;
    }

    if (priority) {
      filter.priority = priority;
    }

    let query = Task.find(filter);

    if (sort === "asc") {
      query = query.sort({ due_date: 1 });
    }

    if (sort === "desc") {
      query = query.sort({ due_date: -1 });
    }

    const tasks = await query;

    res.json(tasks);

  } catch (error) {

    res.status(500).json({
      message: "Server error"
    });

  }

};

export const updateTask = async (req, res) => {

  try {

    const task = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!task) {
      return res.status(404).json({
        message: "Task not found"
      });
    }

    res.json(task);

  } catch (error) {

    res.status(500).json({
      message: "Server error"
    });

  }

};


export const deleteTask = async (req, res) => {

  try {

    const task = await Task.findByIdAndDelete(req.params.id);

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
      message: "Server error"
    });

  }

};