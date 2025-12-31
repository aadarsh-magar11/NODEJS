import express from "express"
import fs from "fs"
const port=1000

const app=express()

app.get("/",(req, res)=>{
    const {username, password}=req.query
    const data=`username:${username}, password:${password}\n`
    fs.appendFileSync('datas.txt',data)
    res.send()
})

app.get("/data",(req,res)=>{ 
    res.send(`your data is ${value}`)
})
app.listen(port,()=>{
    console.log(`server running at http://localhost:${port}`);
})