const express = require('express');
const app = express();
app.use(express.urlencoded({extended: true}));
app.use(express.json());
const cookie = require('cookie-parser');
const jwt = require('jsonwebtoken');
app.use(cookie())
const path = require('path')

app.get('/',(req,res) => {
    res.sendFile(path.join(__dirname, "index.html"))
})


const auth = (req,res,next)=>{
    const username = req.body.username;
    const password = req.body.password;
    if(username == "admin" && password === "admin"){
        next();
    }
    else{
        res.send("invalid username or password")
    }
}

app.post('/login', auth, (req,res)=>{
    const username = req.body.username;
    const token = jwt.sign({username}, "aryaneelshivam", {expiresIn:"1h"})
    res.cookie("token", Verifytoken, {maxAge: 1000*60*60, httpOnly:true})
    res.send("token created")
})

const verify = (req,res,next)=>{
    const token = req.cookies.Verifytoken;
    if(!token){
        return res.redirect("/")
    }
    const decoded = jwt.verify(token, "aryaneelshivam");
    req.user = decoded.username;
    next();
}

app.get('/profile', verify, (req,res)=>{
    res.send(`<h1>Welcome ${req.user}</h1><a href="/logout">Logout</a>`)
})

app.get('/logout', (req,res)=>{
    res.clearCookie("Verifytoken");
    res.redirect("/");
})

app.listen(3000, ()=>{
    console.log("server started at port 3000")
})