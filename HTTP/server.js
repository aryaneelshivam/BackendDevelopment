const http = require('http')
const fs = require('fs')
const path = require('path')

const server  = http.createServer((req,res)=>{
    if(req.url == '/readfile'){
        const readFile = fs.createReadStream(path.join(__dirname,'example.txt'),'utf-8')
        const writeFile = fs.createWriteStream(path.join(__dirname,'copy.txt'))
        readFile.on('data', (chunk)=>{
            writeFile.write(chunk)
        })
        readFile.on('end', ()=>{
            writeFile.end()
            console.log("File copied successfully")
            const content = fs.readFileSync(path.join(__dirname,'copy.txt'),'utf-8')
            res.write(`<h1>File read successfully</h1><p>${content}</p>`)
            res.end()
        })
        readFile.on('error', (err)=>{
            console.log(err)
        })
    }
})

server.listen(3001,()=>{
    console.log("Server started at port 3001")
})