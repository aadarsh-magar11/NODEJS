import express from "express"
import multer from "multer"

const app=express()
const port=3000

//middleware
app.use(express.json())
app.use(express.urlencoded({extended:true}))

//using folder where image is stored
app.use("/uploads", express.static("uploads"))

//declaring storage age 
const storeArea= multer.diskStorage(
    {
        destination: (req,file,cb)=>{
            cb(null, 'uploads/')
        },
        filename:(req,file,cb)=>{
            cb(null, Date.now() + '-' + file.originalname)
        }
    }
)

const upload = multer({storage: storeArea})

app.post("/upload", upload.single('file'), (req, res)=>{
    const imageurl= `http://localhost:${port}/uploads/${req.file.filename}`

    res.json({
        "message":"file uploaded successfully",
        "filename":`${req.file.filename}`,
        "preview":imageurl
    })
})

app.listen(port, ()=>{
    console.log(`server running at http://localhost:${port}`)
})