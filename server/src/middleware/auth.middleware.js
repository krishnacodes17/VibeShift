const jwt = require("jsonwebtoken");
const User = require("../models/user.model");

const authMiddleware = async (req, res, next) => {
    try {
        const token = req.cookies.token;

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized - No token provided"
            })
        }

        const decode = jwt.verify(token, process.env.JWT_SECREAT)

        req.user = await User.findById(decode.id).select("-password")

        next()

    } catch (error) {
        res.status(401).json({
            success: false,
            message: error?.message || "Invalid token"
        })
    }
};


module.exports = authMiddleware