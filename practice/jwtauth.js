const express = require('express');
const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt')

const app = express();

app.use(express.urlencoded({extended: true}))
app.use(express.json())

const secretKey = "aryaneelshivam"

app.get("/login", (req,res)=>{
    res.sendFile(__dirname + "/index.html")
})

//i want to take data from index.html and then check if user uis admin
app.post('/userdata', (req,res)=>{
    const {name, email,password} = req.body;
    
    if(!email || !password || !name){
        return res.send("Please provide all the fields")
    }
    if(email == "admin@gmail.com" && name == "admin" && password == "admin"){
        const token = jwt.sign({name,email},secretKey,{expiresIn:"1h"})
        res.send(token)
        return res.redirect('/dashboard');

    }
    else{
        res.send("Invalid credentials")
    }
    
})

app.listen(3000, ()=>{
    console.log("server running at port 3000...")
}).on("error",(err)=>{
    console.log("Error in starting server")
})
