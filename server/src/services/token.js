const jwt = require("jsonwebtoken")


function generateToken (userId){
    try {
        if(!process.env.JWT_SECREAT) {
            throw new Error("JWT_SECREAT not found in .env file")
        }
        if(!process.env.EXPIRE_TOKEN) {
            throw new Error("EXPIRE_TOKEN not found in .env file")
        }
        
        const token = jwt.sign({id:userId}, process.env.JWT_SECREAT, {expiresIn: process.env.EXPIRE_TOKEN})
        return token
    } catch (error) {
        console.error("Token generation error:", error.message)
        throw new Error(error.message || "token generation failed")
    }
}




module.exports = {generateToken}