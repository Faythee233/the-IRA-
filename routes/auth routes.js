const express = require ("express");
const authRouter = express.Router();


authRouter.post('/sign-up', (req, res) => res.send( {title: 'Sign-up'}));

authRouter.post('/sign-in', (req, res) => res.send( {title: 'Sign-in'}));

module.exports = authRouter;

