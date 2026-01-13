import express from "express"
import multer from "multer"


const app = express()
const port = 3000
app.use(express.json())
app.use(express.urlencoded({ extended: true }))



//declaring the storage type between disk storage and memory storage
const store = multer.diskStorage(
    {
        //this tells where to send the file
        destination: (req, file, cb) => { 
            cb(null, 'uploads/')
        },
        //this adds prefix to the file name such as '(......date.....)-filename'
        filename: (req, file, cb) => {
            cb(null, Date.now() + '-' + file.originalname)
        }
    }
)

const upload = multer({ storage: store })

//creating api
app.post('/upload', upload.single('file'), (req, res) => {
    res.json({ message: "File uploaded successfully", file: req.file })

})


app.listen(port, () => {
    console.log(`server running at http://localhost:${port}`)
})