const express = require("express")
const authMiddleware = require("../middleware/auth.middleware")
const saveMoodController = require("../controllers/mood.controller")
const { saveMoodValidation } = require("../validations/mood.validation")

const router = express.Router()


router.post("/", authMiddleware, saveMoodValidation, saveMoodController)


module.exports = router