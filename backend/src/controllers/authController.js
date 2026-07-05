const prisma = require("../config/prisma");
const bcrypt = require("bcrypt");
const generateToken = require("../utils/jwt");

exports.register = async (req, res) => {

    try {

        const { name, email, password } = req.body;

        const existing = await prisma.user.findUnique({
            where: { email }
        });

        if (existing)
            return res.status(400).json({
                message: "Email already exists"
            });

        const hashed = await bcrypt.hash(password, 10);

        const user = await prisma.user.create({

            data: {

                name,

                email,

                password: hashed

            }

        });

        res.status(201).json({

            token: generateToken(user.id),

            user

        });

    }

    catch (err) {

        res.status(500).json({

            message: err.message

        });

    }

};

exports.login = async (req, res) => {

    try {

        const { email, password } = req.body;

        const user = await prisma.user.findUnique({

            where: {

                email

            }

        });

        if (!user)
            return res.status(404).json({
                message: "User not found"
            });

        const match = await bcrypt.compare(
            password,
            user.password
        );

        if (!match)
            return res.status(400).json({
                message: "Wrong Password"
            });

        res.json({

            token: generateToken(user.id),

            user

        });

    }

    catch (err) {

        res.status(500).json({

            message: err.message

        });

    }

};