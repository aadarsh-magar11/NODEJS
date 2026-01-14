import express from "express"
import jwt from "jsonwebtoken"
import cookieParser from "cookie-parser"

const app=express()
const port=3000
app.use(express.json())
app.use(express.static("public"));

const SECRET_KEY="mysecretkey"

app.post("/login", async(req, res)=>{
    const {username, password}=req.body;

    if(username==="puskar" && password==="123"){
        const token=jwt.sign(//this creates a jwt token
            {username:username},
            SECRET_KEY,
            {expiresIn:"1h"}
        )

        res.cookie("token",token,{//this sends jwt token to cookies in web
            httpOnly:true,
            maxAge:60*60*1000
        })

        res.redirect()
        return res.json({"message":"login successful"})   
    }
    return res.status(401).json({"message":"invalid username or password"})
})


function verifyuser(req, res, next){
    const token=req.cookies.token;

    if(!token){
        return res.status(401).json({"message":"invalid token"})
    }

    try{
        const decoded=jwt.verify(token, SECRET_KEY)
        req.user= decoded

        next();
    }
    catch(err){
        res.status(401).json({"message":"invalid token"})
    }
}

app.get("/home", verifyuser, (req, res) => {
    res.send(`Welcome ${req.user.username}`);
});

app.listen(port,()=>{
    console.log(`server running at http://localhost:${port}`)
})