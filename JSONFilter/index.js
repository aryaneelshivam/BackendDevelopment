const express = require('express');
const app = express();
app.use(express.json());
const fs = require('fs');

const data = JSON.parse(fs.readFileSync('news.json', 'utf-8'));

app.get('/allnews', (req,res)=>{
    res.json(data);
});

app.get('/technology', (req,res)=>{
    const technews = data.filter(news => news.tag === "technology");
    res.json(technews);
});

app.get('/sports', (req,res)=>{
    const sportsnews = data.filter(news => news.tag === "sports");
    res.json(sportsnews);
});

app.get('/news/:id', (req,res)=>{
    const newsId = data.filter(id => id.id === id);
    res.json(newsId);
})


app.listen(3000,()=>{
    console.log("running")
})
