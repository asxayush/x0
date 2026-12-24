import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import proxy from 'express-http-proxy'
import protect from './middleware/auth.middleware.js'
import getCurrentUser from './controllers/user.controller.js'
import { proxyWithHeader } from './utils/proxyWithHeader.js'
import cookieParser from 'cookie-parser'
import morgan from 'morgan'
dotenv.config()

const port = process.env.PORT

const app = express()

app.use(cookieParser())

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}))

app.use(morgan("dev"))


app.get("/", (req,res)=> {
    res.json({message: "hello from gateway"})
})

app.use("/api/auth", proxy(process.env.AUTH_SERVICE))
app.use("/api/chat",protect,  proxyWithHeader(process.env.CHAT_SERVICE))
app.use("/api/agent",protect,  proxyWithHeader(process.env.AGENT_SERVICE))

app.get("/api/me", protect, getCurrentUser)


app.listen(
    port, ()=> {
        console.log(`Gateway started at ${port}`);
        
    }
)