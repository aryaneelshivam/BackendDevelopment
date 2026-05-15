const express = require('express');
const path = require('path');
const app = express();
const port = 4000;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// In-memory Database
let items = [
    { id: 1, name: 'Node.js Basics', category: 'Backend' },
    { id: 2, name: 'Express Middleware', category: 'Backend' }
];

// Serve UI
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views/index.html'));
});

// CREATE
app.post('/items', (req, res) => {
    const newItem = {
        id: Date.now(),
        name: req.body.name,
        category: req.body.category
    };
    items.push(newItem);
    res.redirect('/');
});

// READ
app.get('/api/items', (req, res) => {
    res.json(items);
});

// UPDATE
app.post('/items/update', (req, res) => {
    const { id, name, category } = req.body;
    items = items.map(item => item.id == id ? { id: parseInt(id), name, category } : item);
    res.redirect('/');
});

// DELETE
app.get('/items/delete/:id', (req, res) => {
    items = items.filter(item => item.id != req.params.id);
    res.redirect('/');
});

app.listen(port, () => {
    console.log(`🚀 CRUD Server running at http://localhost:${port}`);
});
