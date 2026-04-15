const express = require("express")
const cors = require("cors")
const cookieParser = require("cookie-parser")
const app = express()


app.use(cors())
app.use(express.json())
app.use(cookieParser())


const authRoutes = require("./routes/auth.routes")
const moodRouter = require("./routes/mood.routes")
const musicRouter = require("./routes/music.routes")

app.use("/api/auth",authRoutes) 
app.use("/api/mood",moodRouter)
app.use("/api/music",musicRouter )




module.exports = app