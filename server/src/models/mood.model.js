const mongoose = require("mongoose")

const moodSchema = new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId ,
        ref:"User"
    },

    mood:{
        type:String,
        enum:["happy", "sad", "angry","calm"],
        required:true,
        index:true,
        lowercase:true
    }


},{timestamps:true})


module.exports = mongoose.model("Mood" , moodSchema)