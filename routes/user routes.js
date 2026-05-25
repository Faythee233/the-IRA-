const express = require ("express");
const userRouter = express.Router();



userRouter.get('/', (req, res) => res.send ({title: 'GET all users'}));

userRouter.get('/:id', (req, res) => res.send ({title: 'GET user details'}));

userRouter.put('/:id', (req, res) => res.send ({title: 'UPDATE user'}));


module.exports = userRouter;
