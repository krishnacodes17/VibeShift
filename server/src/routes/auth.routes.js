const express = require("express")
const authRouter = express.Router()
const validators = require("../validations/auth.validation")


const { registerUsercontroller, loginUserController } = require("../controllers/auth.controller")


authRouter.post("/register", validators.registerUserValidation ,registerUsercontroller)
authRouter.post("/login", validators.loginUserValidation ,loginUserController)



module.exports = authRouter