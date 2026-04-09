const express = require("express")
const authRouter = express.Router()



const { registerUsercontroller } = require("../controllers/auth.controller")


authRouter.post("/register",registerUsercontroller)



module.exports = authRouter