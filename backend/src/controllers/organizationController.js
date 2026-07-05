const prisma = require("../config/prisma");

// Create Organization
exports.createOrganization = async (req, res) => {
  try {
    const { name } = req.body;

    const organization = await prisma.organization.create({
      data: {
        name,
        members: {
          create: {
            userId: req.user.id,
            role: "ADMIN",
          },
        },
      },
      include: {
        members: true,
      },
    });

    res.status(201).json(organization);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// Get My Organizations
exports.getOrganizations = async (req, res) => {
  try {
    const organizations = await prisma.organization.findMany({
      where: {
        members: {
          some: {
            userId: req.user.id,
          },
        },
      },
      include: {
        members: true,
      },
    });

    res.json(organizations);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};