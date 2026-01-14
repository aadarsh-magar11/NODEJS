import express from "express";
import mongoose from "mongoose";
import bcrypt from "bcrypt";
import User from "./model.js";

const app = express();

// ================= Middleware =================
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(express.static("public"));

// ================= MongoDB Connection =================
mongoose.connect("mongodb://127.0.0.1:27017/signuplogin")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error(err));

// ================= Signup Route =================
app.post("/signup", async (req, res) => {
  try {
    const { username, email, password, conpassword } = req.body;

    // Check password match
    if (password !== conpassword) {
      return res.status(400).send("Passwords do not match");
    }

    // Check if email already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).send("Email already registered");
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Save user
    await User.create({
      username,
      email,
      password: hashedPassword
    });

    res.redirect("/login.html")
  } 
  catch (error) {
    console.error(error);
    res.status(500).send("Server error");
  }
});

// =======================login logic============================
app.post("/login", async(req, res)=>{
try{
  const {email, password}=req.body;

  //checking if email is in db
  const usermail= await User.findOne({email});
  if(usermail){
    const userpass= await bcrypt.compare(password, usermail.password);
    if(userpass){
      res.redirect("/home.html")
    }
    else{
      return res.status(401).send("invalid email or password")
    }
  }
  else{
    return res.status(401).send("invalid email or password")
  }
  
}
catch(error){
      console.error(error);
    res.status(500).send("Server error");
}
})


// ================= Server =================
app.listen(2000, () => {
  console.log("Server running on port 2000");
});


