import express from 'express'
import cors from "cors"
import dotenv from "dotenv"
import clerkRoute from './routes/clerk.route.js'
import userRoute from './routes/user.route.js'

dotenv.config()
const app = express()

// Frontend URL
const Base_URL = false
const allowedOrigins =Base_URL ? "https://foodify2-six.vercel.app":"http://localhost:5173"

app.use(
    cors({
        origin:allowedOrigins,
        credentials:true,
    })
)

app.use(express.json())



app.use("/api/webhook", clerkRoute )

app.use("/api/users", userRoute)

export default app