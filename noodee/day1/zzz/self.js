import express from "express"

const app=express()
const port=3000

app.get("/",(req, res)=>{
    res.send("here is your data")
})

app.get("/login",(req,res)=>{
    res.send("you submitted")
})

app.listen(port,()=>{
    console.log(`your server at http://localhost:${port}`)
})
