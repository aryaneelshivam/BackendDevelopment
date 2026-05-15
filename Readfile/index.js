const express = require('express')
const app = express()
app.use(express.urlencoded({extended: true}))
app.use(express.json())

const path = require('path')

const fs = require('fs')

app.get('/readfile',(req,res)=>{
    try{
        const readFile = fs.readFileSync(path.join(__dirname,'sample.txt'),'utf-8')
        res.send(readFile)
    }
    catch(err){
        res.send("File not found!")
    }
})

app.listen(3001,()=>{
    console.log("Server started at port 3001")
})

