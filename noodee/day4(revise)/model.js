import mongoose from "mongoose"

const taskSchema= new mongoose.Schema({
    todotask:{
        type: String,
        required: true
    },
    date:{
        type:Date,
        required: true
    },
    priority:{
        type:String
    }
}, {timestamp: true})

export default mongoose.model("todo_database", taskSchema)
