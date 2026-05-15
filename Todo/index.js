const express = require('express');
const mongoose = require('mongoose');
const path = require('path')
const app = express();
app.use(express.urlencoded({extended: true}))
app.use(express.json());

const uri = "mongodb://localhost:27017/todo"

mongoose.connect(uri).then(()=>{console.log("Connection successful")}).catch((err)=>{console.log(err)})

const todoSchema = new mongoose.Schema({
    task:String,
    isCompleted: Boolean,
    deadline: Date,
    createdAt: Date
})

const todoModel = mongoose.model('todo',todoSchema);



app.get('/',(req,res)=>{
    res.sendFile(path.join(__dirname, '/index.html'));
})

app.get('/todos', async (req, res) => {
    try {
        const todos = await todoModel.find().sort({ createdAt: -1 });
        res.json(todos);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
})

app.post('/add', async (req,res)=>{
    const task = req.body.task;
    const deadline = req.body.deadline;
    const todo = new todoModel({
        task: task,
        isCompleted: false,
        deadline: deadline,
        createdAt: Date.now()
    })

    await todo.save()
    console.log("Task added successfully")
    res.status(201).json(todo)
})

app.post('/markdone', async(req,res)=>{
    const id = req.body.id;
    await todoModel.findByIdAndUpdate(id, {isCompleted: true})
    console.log("Task marked as done")
    res.json({ success: true })
})

app.post('/delete', async(req,res)=>{
    const id = req.body.id;
    await todoModel.findByIdAndDelete(id)
    res.json({ success: true })
})

app.post('/update',async(req,res)=>{
    const id = req.body.id;
    const task = req.body.task;
    const deadline = req.body.deadline;
    await todoModel.findByIdAndUpdate(id, {task: task, deadline: deadline})
    res.json({ success: true })
    console.log("task updated successfully", id, task, deadline)
})


app.listen(3000, ()=>{console.log("server running t port 3000")}).on("error", (err)=>{console.log(err)});
