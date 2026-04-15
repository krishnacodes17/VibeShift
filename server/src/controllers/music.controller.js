const getSongByMood = require("../services/musicService");

const getMusicController = async (req,res)=>{
    try {
        const {mood} = req.params;

        const songs = await getSongByMood(mood);

        res.status(200).json({
            success:true,
            mood: mood ,
            songs: songs
        })

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

module.exports = getMusicController