import express from "express"
import router from "./routes/index.js"
import {env} from "./config/env.js"

const app =express()


app.use("/api", router)

app.listen(env.PORT,()=>{
    console.log("Server running")
})