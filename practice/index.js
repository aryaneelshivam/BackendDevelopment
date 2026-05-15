const express = require('express');
const app = express();
const fs = require('fs');
const path = require('path');

const users = [
    {
        id : 1,
        name : "aryaneel shivam",
        email : "[EMAIL_ADDRESS]",
        password : "password123",
        role: "admin"
    },
    {
        id : 2,
        name : "Rahul Shrivastava",
        email : "[EMAIL_ADDRESS]",
        password : "password456",
        role: "user"
    },
    {
        id : 3,
        name : "Riya Shrivastava",
        email : "[EMAIL_ADDRESS]",
        password : "password123",
        role: "user"
    }
];

const permissions = {
    admin: ["dashboard", "user", "profiles"],
    user: ["profile", "dashboard"],
    guest: [""]
}


app.get('/', (req,res)=>{
    res.sendFile(path.join(__dirname, "/index.html"))
})

app.use(express.urlencoded({extended : true}))
app.use(express.json())

//add a middleware
const access = (req,res, next)=>{
    const userData = fs.readFileSync('userdata.json')
    const parseUserdata = JSON.parse(userData)
    if(parseUserdata.email == ""){
        res.send("You are not authorized to access this page")
    }
    else{
        next()
    }
}

app.post('/userdata',access,(req,res)=>{
    const name = req.body.name;
    const email = req.body.email;
    const password  = req.body.password;

    if(!name || !email || !password){
        res.send("all fields are required")
    }
    else if(!email.includes(users)){
        res.send("email is not valid")
    }
    else if(!password.includes(users)){
        res.send("password is not valid")
    }
    else if(!name.includes(users)){
        res.send("name is not valid")
    }
    else{
        res.send(`<p>hello ${name}</p>
        <p>your email is ${email}</p>
        <p>your password is ${password}</p>`)

        const userjsondata = {
            name : name,
            email : email,
            password : password
        }

        try{
            const createFile = fs.writeFileSync('userdata.txt', `name - ${name}\nemail - ${email}\npassword - ${password}`)
            console.log("Data written to file successfully")

            const createJsonFile = fs.writeFileSync('userdata.json', JSON.stringify(userjsondata))
            console.log("Json file created successfully")

        } catch(err){
            console.log("Error in writing file")
        }
    }
})
    app.get('/showdata', access, (req,res)=>{
        try{
            const userdata = JSON.parse(fs.readFileSync('userdata.json'))
            res.send(userdata)
        }
        catch(err){
            console.log("Error in reading file")
            res.send("Error in reading file")
        }
    })

app.listen(3000, ()=>{
    console.log("server runnig at port 3000...")
}).on("error",(err)=>{
    console.log("Error in starting server " + err)
})