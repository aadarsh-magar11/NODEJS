import express from "express"
import fs from "fs"
const app=express();

app.use(express.urlencoded({extended:true}))

app.post("/", (req, res)=>{
    const{username, password}=req.body
    const data=`username:${username}, password:${password}`
    fs.appendFileSync("info.txt", data)
    res.send()
})

app.listen(3000, ()=>{
    console.log(`server running at http://localhost:3000/`)
})