const saveMoodService = require("../services/mood.service")



const saveMoodController = async (req,res)=>{
    try {
        const mood = await saveMoodService(req.user._id , req.body.mood)

        res.status(201).json({
            success:true,
            message:"mood saved successfully",
            mood
        })

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error?.message || "Failed to save mood"
        })
    }
}


module.exports = saveMoodController