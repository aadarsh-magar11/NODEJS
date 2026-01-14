import express from "express"
import bcrypt from "bcrypt"
const app=express()

import usermodel from './model.js'

// app.get("/",(req, res)=>{
//     res.send("hello")
// })

app.use(express.json());
app.use(express.urlencoded({extended:true}))

app.post("/login",async(req,res)=>{
    const{username, password}=req.body;
    let hass=await bcrypt.hash(password, 10);
    let data=await usermodel.create({
        username:username,
        password:hass
    })
    res.send("data submitted")
})

// //===================adding a data following the schema=======================================
// app.get("/create",async(req, res)=>{
//     let user_data=await usermodel.create({
//         username:"puskar",
//         password:"1234"
//     })
//     res.send("vayohai")
// })
// app.get("/createanshul",async(req, res)=>{
//     let user_data=await usermodel.create({
//         username:"anshul",
//         password:"1234"
//     })
//     res.send("vayohai")
// })

// //=========================reading all the datas=============================================
// app.get("/read",async(req,res)=>{
//     let find_user=await usermodel.find()
//     res.send(find_user)
// })

// //==========================finding a particular data=========================================
// app.get("/readone", async(req,res)=>{
//     let findone=await usermodel.findOne({username:"puskar"})
//     res.send(findone)
// })

// //==========================udpating a data======================================================
// app.get("/updateOne",async(req, res)=>{
//     let update1=await usermodel.findOneAndUpdate({username:"anshul"},{username:"sushank"},{new:true})
//     res.send(update1)
// })

// //=========================deleting a particular data============================================
// app.get("/deleteOne",async(req, res)=>{
//     let delete1= await usermodel.findOneAndDelete({username:"sushank"})
//     res.send(delete1)
// })

//=======================listening================================================================
app.listen(3000,()=>{
    console.log(`server at http://localhost:3000/`)
})

