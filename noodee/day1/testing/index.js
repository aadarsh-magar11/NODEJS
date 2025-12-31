import express from "express"
import fs from "fs"

const port=2000
const app=express()

app.get("/vayo",(req, res)=>{
    res.send("vayo hai")
})

app.listen(port,()=>{
    console.log(`server at http://localhost:${port}`)
})