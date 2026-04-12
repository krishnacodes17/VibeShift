const {body , validationResult} = require("express-validator")


const responseWithValidationError = (req,res,next)=>{
    const error = validationResult(req);
    if(!error.isEmpty()){
        return res.status(400).json({error:error.array()})
    }
    next()
}

const registerUserValidation = [
    body("username")
    .isString()
    .withMessage("username must be required")
    .isLength({min:3})
    .withMessage("username must be at least 3 character long"),

    body("email")
    .isEmail()
    .withMessage("Invalid email address")
    .normalizeEmail(),

    body("password")
    .notEmpty()
    .withMessage("password is required")
    .isLength({min:6})
    .withMessage("password length must be at least 6 character"),

    responseWithValidationError
    
] 


const loginUserValidation = [
    body("email")
    .isEmail()
    .withMessage("Invalid email address")
    .normalizeEmail(),

    body("password")
    .notEmpty()
    .withMessage("password is required")
    .isLength({min:6})
    .withMessage("password length must be at least 6 character"),

    responseWithValidationError
]

module.exports ={
    registerUserValidation,
    loginUserValidation
}