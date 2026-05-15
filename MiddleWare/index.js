const express = require('express')
const app = express();
app.use(express.json());
app.use(express.urlencoded({extended:true}));

//logger middleware
const logger = (req,res,next)=>{
    const method = req.method;
    const url = req.url;
    const time = new Date().toLocaleTimeString();
    console.log(`[${time}] ${method} request to ${url}`);
    next();
};
app.use(logger);

//auth middleware
const auth = (req,res,next)=>{
    const {user} = req.query;
    if(user === "admin"){
        req.user = user;
        next();
    }else{
        res.status(401).send("Unauthorized: Authentication failed.");
    }
}

//conditional middleware
const mustBeAdmin = (req,res,next)=>{
    // In this logic, it's checking the property set by 'auth'
    if(req.user === "admin"){
        next();
    }else{
        res.status(403).send("Forbidden: Admins only.");
    }
}

// Applying both: auth (to identify) and mustBeAdmin (to authorize)
app.get('/dashboard', auth, mustBeAdmin, (req, res)=>{
    res.send("Welcome to the dashboard, Admin!");
})

app.get('/', (req, res) => {
    res.send("Server is up and running.");
});

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});

