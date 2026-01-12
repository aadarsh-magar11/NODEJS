import express from "express"
import mongoose from "mongoose"
import todo_database from "./model.js"

const app=express()
const port=3000

//Middleware
app.use(express.urlencoded({extended:true}))
app.use(express.json())

//mongodb connection
mongoose.connect("mongodb://localhost:27017/todolist")
.then(()=>{console.log("mongodb connected")})
.catch(err => console.error(err))

//adding task
app.post("/addtask", async(req,res)=>{
    try{
        const{todotask, date, priority}=req.body;

        //adding task
        await todo_database.create({
            todotask,
            date,
            priority
        })
        res.send("task added")
    }
    catch(error){
        console.error(error);
        res.status(500).send("server error")
    }
})

//running server
app.listen(port, ()=>{
    console.log(`server running at http://localhost:${port}`)
})