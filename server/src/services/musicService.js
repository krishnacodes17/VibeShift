const axios = require("axios");
const musicQuery = require("../utils/moodQuery");
const moodQuery = require("../utils/moodQuery");

const getSongByMood = async (mood) => {
  const query = moodQuery[mood];

  const url = `https://www.googleapis.com/youtube/v3/search`;

  const response = await axios.get(url, {
    params: {
      part: "snippet",
      q: query,
      key: process.env.YOUTUBE_API_KEY,
      maxResults: 2,
      type: "video",
    },
  });

   return response.data.items.map((item) => ({
    title: item.snippet.title,
    videoId: item.id.videoId,
    thumbnail: item.snippet.thumbnails.default.url,
  }));
};


module.exports = getSongByMood