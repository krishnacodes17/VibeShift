const express = require("express")
const authRouter = express.Router()
const validators = require("../validations/auth.validation")

const { registerUsercontroller, loginUserController } = require("../controllers/auth.controller")
const authMiddleware = require("../middleware/auth.middleware")


authRouter.post("/register", validators.registerUserValidation ,registerUsercontroller)
authRouter.post("/login", validators.loginUserValidation ,loginUserController)

authRouter.post("/getme" , authMiddleware , (req,res)=>{
    res.json("middelware testing ")
})

module.exports = authRouter