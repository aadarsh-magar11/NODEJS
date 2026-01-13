import mongoose from "mongoose"

const fileSchema = new mongoose.Schema({
    file:{
        type:File
    },
    dos:{
        type:String
    }
}, 
{timestamp: true})

export default mongoose.model("files", fileSchema)