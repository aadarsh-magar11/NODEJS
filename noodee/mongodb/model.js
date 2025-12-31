import mongoose from "mongoose"
mongoose.connect(`mongodb://localhost:27017/userdb`)

//============schema====================================================
const sch=mongoose.Schema({
    username:String,
    password:String
}) 

//==================
const mdl=mongoose.model("anshulJhat",sch)

export default mdl