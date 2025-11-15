const express = require('express');

const { runValidation } = require('../validation/valid');
const { registerUser } = require('../controllers/user');
const { userRegistrationValidation } = require('../validation/auth');
const userRoutes = express.Router();


userRoutes.post("/register",userRegistrationValidation, runValidation, registerUser );


module.exports = userRoutes;