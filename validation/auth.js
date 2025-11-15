const { check } = require("express-validator");

exports.userRegistrationValidation =[
     check("name")
    .trim()
    .notEmpty()
    .withMessage("Name is missing")
    .isLength({min: 5})
    .withMessage('Name must have at least 5 characters')
    .isLength({max: 30})
    .withMessage('Name can have maximum least 30 characters'),

     check("email")
    .trim()
    .notEmpty()
    .withMessage("Email is missing")
    .isEmail()
    .withMessage("Not a valid email"),

    check("password")
    .trim()
    .notEmpty()
    .withMessage("Passwod is missing")
    .isLength({min: 5})
    .withMessage('password must have at least 5 characters'),

    check("dob")
    .trim()
    .notEmpty()
    .withMessage("Date of birth is missing")
    .isISO8601()
    .toDate()
    .withMessage('Not a valid date'),
];