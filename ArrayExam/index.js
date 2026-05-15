const express = require('express')
const app = express();
app.use(express.urlencoded({extended: true}));
app.use(express.json());
const path = require('path');

let arr = [];

app.get('/', (req,res)=>{
    res.sendFile(path.join(__dirname, "/index.html"));
})

app.post('/insertintoarray', (req,res)=>{
    const num1 = parseInt(req.body.number1);
    const num2 = parseInt(req.body.number2);
    const num3 = parseInt(req.body.number3);
    const num4 = parseInt(req.body.number4);
    const num5 = parseInt(req.body.number5);

    arr = [num1, num2, num3, num4, num5];

    res.send(`
        <h1>Numbers in Array</h1>
        <p>${arr.join(', ')}</p>
        <hr>
        <a href="/evennumbers">View Even Numbers</a> | <a href="/">Go Back</a>
    `)
})

app.get('/evennumbers', (req,res)=>{
    if (arr.length === 0) {
        return res.send("<h1>No numbers found!</h1><p>Please <a href='/'>go back</a> and submit numbers first.</p>");
    }

    const evenarr = [];

    arr.forEach((num)=>{
        if(!isNaN(num) && num % 2 === 0){
            evenarr.push(num);
        }
    })

    res.send(`
        <h1>Even Numbers</h1>
        <p>${evenarr.length > 0 ? evenarr.join(', ') : 'None found'}</p>
        <hr>
        <a href="/">Back to Form</a>
    `);
})

app.get('/average', (req,res) =>{
    if(arr.length === 0){
        return res.send("<h1>No numbers found!</h1><p>Please <a href='/'>go back</a> and submit numbers first.</p>");
    }

    let sum = 0;
    arr.forEach(num =>{
        if(!isNaN(num)){
            sum+= num;
        }
    })

    let avg = sum / arr.length;

    res.send(`
        <h1>Average of Numbers</h1>
        <p>Average = ${avg.toFixed(2)}</p>
        <hr>
        <a href="/">Back to Form</a>
    `)
})

app.listen(3000, ()=>{
    console.log("Server running at port 3000...")
})
