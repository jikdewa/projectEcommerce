const express = require('express');

const router = express.Router();

const UserController = require('../controllers/userController');

// Register
router.post(
    '/register',
    UserController.registerUser
);

// Login
router.post(
    '/login',
    UserController.loginUser
);

// Get all users
router.get(
    '/',
    UserController.getAllUsers
);

// // Get user by id
// router.get(
//     '/:id',
//     UserController.getUserById
// );

// // Update user
// router.put(
//     '/:id',
//     UserController.updateUser
// );

// // Delete user
// router.delete(
//     '/:id',
//     UserController.deleteUser
// );
// router.put('/:id', UserController.updateUser);
module.exports = router;