import express from "express"
import {env}from "./config/env.js"
import {healthRouter} from "./routes/health.routes.js"

const app = express()

app.use("/api/health", healthRouter)

app.listen(env.PORT, ()=>{
    console.log(`Server running ${env.PORT} (${env.NODE_ENVS})`)
})