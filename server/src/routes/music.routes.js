const express = require("express")
const router = express.Router()

const authMiddleware = require("../middleware/auth.middleware")
const getMusicController = require("../controllers/music.controller")


router.get("/:mood" , authMiddleware , getMusicController)

module.exports = router