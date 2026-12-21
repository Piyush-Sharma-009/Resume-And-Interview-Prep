const express = require("express")
const cookieParser = require("cookie-parser")
const cors = require("cors")

const app = express()
const configuredOrigins = (process.env.CORS_ORIGINS || "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean)

if (process.env.NODE_ENV === "production" && configuredOrigins.length === 0) {
    throw new Error("CORS_ORIGINS must be configured in production")
}

const allowedOrigins = new Set([
    ...(process.env.NODE_ENV === "production" ? ["resume-interview-prep-ten.vercel.app"] : ["http://localhost:5173"]),
    ...configuredOrigins
])

app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin: (origin, callback) => {
        if (!origin || allowedOrigins.has(origin)) {
            return callback(null, true)
        }

        return callback(new Error("Origin not allowed by CORS"))
    },
    credentials: true
}))

/* require all the routes here */
const authRouter = require("./routes/auth.routes")
const interviewRouter = require("./routes/interview.routes")


/* using all the routes here */
app.use("/api/auth", authRouter)
app.use("/api/interview", interviewRouter)



module.exports = app