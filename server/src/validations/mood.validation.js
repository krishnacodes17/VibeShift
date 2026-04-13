const { body, validationResult } = require("express-validator")

const responseWithValidationError = (req, res, next) => {
    const error = validationResult(req);
    if (!error.isEmpty()) {
        return res.status(400).json({
            success: false,
            message: "Validation failed",
            error: error.array()
        })
    }
    next()
}

const saveMoodValidation = [
    body("mood")
        .notEmpty()
        .withMessage("mood is required")
        .isIn(["happy", "sad", "angry", "calm"])
        .withMessage("mood must be one of: happy, sad, angry, calm"),

    responseWithValidationError
]

module.exports = {
    saveMoodValidation
}
