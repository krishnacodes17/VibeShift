const Mood = require("../models/mood.model")


const saveMoodService = async (userId , mood)=>{
    try {
        if(!userId) {
            throw new Error("User ID is required")
        }

        const newMood = await Mood.create({
            user : userId ,
            mood: mood
        })

        return newMood
    } catch (error) {
        throw new Error(error?.message || "Failed to save mood")
    }
}


module.exports = saveMoodService