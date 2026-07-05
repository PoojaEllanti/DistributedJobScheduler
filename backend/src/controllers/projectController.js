const prisma = require("../config/prisma");

exports.createProject = async (req, res) => {
  try {
    const { name, description, organizationId } = req.body;

    const project = await prisma.project.create({
      data: {
        name,
        description,
        organizationId,
      },
    });

    res.status(201).json(project);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

exports.getProjects = async (req, res) => {
  try {
    const projects = await prisma.project.findMany({
      include: {
        organization: true,
      },
    });

    res.json(projects);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};