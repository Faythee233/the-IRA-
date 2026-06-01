const express = require ("express");
const userRouter = express.Router();
const { getAllUsers, getUser, updateUser } = require('../controllers/usercontroller');
const verifyToken = require('../middlewares/authmiddleware');
const checkRole = require('../middlewares/rolemiddleware');

userRouter.get('/', verifyToken, checkRole('admin'), getAllUsers);

userRouter.get('/:id', verifyToken, getUser);

userRouter.put('/:id', verifyToken, updateUser);

module.exports = userRouter;
