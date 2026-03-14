import Project from "../models/project.model.js";

export const createProject = async (req, res) => {

  try {

    const { name, description } = req.body;

    if (!name) {
      return res.status(400).json({
        message: "Project name is required"
      });
    }

    const project = new Project({
      name,
      description
    });

    await project.save();

    res.status(201).json(project);

  } catch (error) {

    res.status(500).json({
      message: "Server error"
    });

  }

};

export const getProjects = async (req, res) => {

  try {

    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    const totalProjects = await Project.countDocuments();

    const projects = await Project.find()
      .skip((page - 1) * limit)
      .limit(limit);

    res.json({
      total: totalProjects,
      page,
      limit,
      projects
    });

  } catch (error) {

    res.status(500).json({
      message: "Server error"
    });

  }

};

export const getProjectById = async (req, res) => {

  try {

    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({
        message: "Project not found"
      });
    }

    res.json(project);

  } catch (error) {

    res.status(500).json({
      message: "Server error"
    });

  }

};

export const deleteProject = async (req, res) => {

  try {

    const project = await Project.findByIdAndDelete(req.params.id);

    if (!project) {
      return res.status(404).json({
        message: "Project not found"
      });
    }

    res.json({
      message: "Project deleted successfully"
    });

  } catch (error) {

    res.status(500).json({
      message: "Server error"
    });

  }

};