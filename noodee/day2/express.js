/*
MERN- mangodb, express js, react, node
*/
//importing the express js
import express from "express"

const app= express()

// ========================================routing===================================
//path that is written after the url like http://localhost:1000/...(route)..
// or www.daraz.com/...(route)...
app.get("/",(req,res)=>{
    res.send({'message':'hello there'})
})
//here "/" is route and the function that is used is requestHandler 
// app.get(route, requestHandler)

app.get("/message",(req,res)=>{
    res.json({"message":"hello"})
})

//===================================running the server==============================
app.listen(3000, ()=>{
    console.log(`server running at http://localhost:3000`)
})

