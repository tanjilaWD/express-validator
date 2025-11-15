const { check, validationResult } = require("express-validator")

 // input validation
   exports.runValidation =(req,res,next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        let errorsList = errors.array().map((error) => error.msg)
      return res.status(400).json({ errors:errorsList });
    }
    next();
    
   };