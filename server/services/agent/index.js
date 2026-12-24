import dotenv from 'dotenv'
dotenv.config()
import express from 'express'

import connectDB from './config/db.js'
import cookieParser from 'cookie-parser'
import cors from 'cors'
import agentRouter from './routes/agent.routes.js'


const port = process.env.PORT

const app = express()

app.use(cors({
    origin:process.env.FRONTEND_URL,
    credentials: true
}))


app.use(express.json())
app.use("/", agentRouter)

app.get("/", (req,res)=> {
    res.json({message: "hello from agent"})
})


app.use(cookieParser())


app.listen(
    port, ()=> {
        console.log(`agent started at ${port}`);
        connectDB()
        
    }
)