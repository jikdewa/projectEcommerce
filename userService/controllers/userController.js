const UserModel = require('../models/userModel');
const { sendEvent } = require('../config/queue');

const UserController = {

    registerUser: async (req, res) => {

        const { username, password, role } = req.body;

        if (!username || !password) {
            return res.status(400).json({
                message: 'Username and password are required'
            });
        }

        try {

            const userId = await UserModel.create(
                username,
                password,
                role || 'customer'
            );

            res.status(201).json({
                message: 'User registered successfully',
                userId
            });

        } catch (error) {

            console.error('Error registering user:', error);

            res.status(500).json({
                message: 'Error registering user'
            });
        }
    },

    loginUser: async (req, res) => {

        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({
                message: 'Username and password are required'
            });
        }

        try {

            const user = await UserModel.findByUsername(username);

            if (!user) {
                return res.status(404).json({
                    message: 'User not found'
                });
            }

            if (user.password !== password) {
                return res.status(401).json({
                    message: 'Invalid credentials'
                });
            }

            res.status(200).json({
                message: 'Login successful',
                user: {
                    id: user.id,
                    username: user.username,
                    role: user.role
                }
            });

        } catch (error) {

            console.error('Error logging in user:', error);

            res.status(500).json({
                message: 'Error logging in user'
            });
        }
    },

    getAllUsers: async (req, res) => {

        try {

            const users = await UserModel.getAll();

            res.status(200).json(users);

        } catch (error) {

            console.error('Error getting all users:', error);

            res.status(500).json({
                message: 'Error getting all users'
            });
        }
    }
};

module.exports = UserController;