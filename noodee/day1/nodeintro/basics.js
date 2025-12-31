import express from "express"
const app=express()
const port = 1000
app.get("/basic",(req, res)=>{  //requires req and res for function
    res.send("hello world");
})

app.get("/dineshsays", (req, res)=>{
    res.send({"dinesh":"i am shit"});
})

app.listen(port,()=>{
    console.log(`server running at http://localhost:${port}`)//formatted way ma use gareko
}); // doesnot directly displays the content so requiures listen

/*
npm-node package manager
installing npm package- npm i package_name
uninstall - npm uninstall package_name

==========INSTALLING PARTICULAR VERSION==========================
npm i packagename@version
eg- install i accessibility@3.0.9

===========DEVDEPENDENCIES=====================================
packages that we use while developing web but after its deployment we dont use them
*/