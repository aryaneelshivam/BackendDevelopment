const express = require('express');
const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');
const cookieParser = require('cookie-parser');
const app = express();

const port = 3000;
const secretKey = "news_portal_secret_key";

// Middlewares
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());

// Connect to MongoDB
const uri = "mongodb://localhost:27017/newsdb";
mongoose.connect(uri)
    .then(() => console.log("✅ Connected to MongoDB"))
    .catch((err) => console.log("❌ Error connecting to MongoDB", err));

// --- Database Schemas ---

const userSchema = new mongoose.Schema({
    name: String,
    email: { type: String, unique: true, required: true },
    password: { type: String, required: true },
    role: { type: String, default: 'user' } // 'user' or 'admin'
});
const User = mongoose.model("user", userSchema);

const newsSchema = new mongoose.Schema({
    title: String,
    description: String,
    author: String,
    createdAt: { type: Date, default: Date.now }
});
const News = mongoose.model("news", newsSchema);

// --- RBAC Middlewares ---

// Check if user is logged in (JWT)
const authenticate = (req, res, next) => {
    const token = req.cookies.token;
    if (!token) return res.status(401).send('<h1>Access Denied</h1><p>Please <a href="/login">login</a> to continue.</p>');
    
    jwt.verify(token, secretKey, (err, decoded) => {
        if (err) return res.status(403).send('<h1>Session Expired</h1><p>Please <a href="/login">login again</a>.</p>');
        req.user = decoded; // Contains id, email, role, name
        next();
    });
};

// Check if user has specific role privileges
const authorize = (roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            return res.status(403).send(`<h1>Forbidden</h1><p>You need ${roles.join(' or ')} privileges to access this.</p><a href="/viewnews">Go back</a>`);
        }
        next();
    };
};

// --- Routes ---

app.get('/', (req, res) => res.sendFile(__dirname + "/home.html"));
app.get('/login', (req, res) => res.sendFile(__dirname + "/login.html"));
app.get('/signup', (req, res) => res.sendFile(__dirname + "/signup.html"));

// Signup: Automatically assigns 'admin' if email contains 'admin'
app.post("/signup", async (req, res) => {
    const name  = req.body.name;
    const email = req.body.email;
    const password = req.body.password;
    if (!name || !email || !password) return res.send("All fields are required");

    try {
        const foundUser = await User.findOne({ email });
        if (foundUser) return res.send("User already exists");

        const role = email.includes('admin') ? 'admin' : 'user';
        const newUser = new User({ name: name, email: email, password: password, role: role });
        await newUser.save();
        res.redirect("/login");
    } catch (err) {
        res.status(500).send("Error during signup");
    }
});

// Login: Generates JWT
app.post("/login", async (req, res) => {
    const email = req.body.email;
    const password = req.body.password;
    if (!email || !password) return res.send("Email and Password required");

    try {
        const foundUser = await User.findOne({ email });
        if (!foundUser || foundUser.password !== password) {
            return res.send("Invalid credentials");
        }

        const token = jwt.sign({ 
            id: foundUser._id, 
            email: foundUser.email, 
            role: foundUser.role, 
            name: foundUser.name 
        }, secretKey, { expiresIn: '1h' });

        res.cookie('token', token, { httpOnly: true });
        res.send(`
            <h1>Welcome ${foundUser.name}!</h1>
            <p>Your Role: <strong>${foundUser.role}</strong></p>
            <nav>
                <a href="/viewnews">View News Feed</a> | 
                <a href="/submitnews">Submit News (Admin Only)</a> | 
                <a href="/logout">Logout</a>
            </nav>
        `);
    } catch (err) {
        res.status(500).send("Error during login");
    }
});

app.get('/logout', (req, res) => {
    res.clearCookie('token');
    res.redirect('/');
});

// Admin-Only Route
app.get('/submitnews', authenticate, authorize(['admin']), (req, res) => {
    res.sendFile(__dirname + "/form.html");
});

app.post("/submitnews", authenticate, authorize(['admin']), async (req, res) => {
    const { title, description, author } = req.body;
    try {
        const newNews = new News({ title, description, author });
        await newNews.save();
        res.send("✅ News story published successfully! <a href='/viewnews'>View Feed</a>");
    } catch (err) {
        res.status(500).send("Error publishing news");
    }
});

// --- CRUD: UPDATE ---
// 1. Get the edit form
app.get('/editnews/:id', authenticate, authorize(['admin']), async (req, res) => {
    try {
        const story = await News.findById(req.params.id);
        if (!story) return res.send("Story not found");
        
        res.send(`
            <h1>Edit News Story</h1>
            <form action="/updatenews/${story._id}" method="POST">
                <input type="text" name="title" value="${story.title}" required><br><br>
                <textarea name="description" required>${story.description}</textarea><br><br>
                <input type="text" name="author" value="${story.author}" required><br><br>
                <button type="submit">Update Story</button>
                <a href="/viewnews">Cancel</a>
            </form>
        `);
    } catch (err) {
        res.send("Error loading story for edit");
    }
});

// 2. Handle the update
app.post('/updatenews/:id', authenticate, authorize(['admin']), async (req, res) => {
    const { title, description, author } = req.body;
    try {
        await News.findByIdAndUpdate(req.params.id, { title, description, author });
        res.send("✅ Story updated! <a href='/viewnews'>Back to Feed</a>");
    } catch (err) {
        res.send("Error updating story");
    }
});

// --- CRUD: DELETE ---
app.get('/deletenews/:id', authenticate, authorize(['admin']), async (req, res) => {
    try {
        await News.findByIdAndDelete(req.params.id);
        res.redirect('/viewnews');
    } catch (err) {
        res.send("Error deleting story");
    }
});

// User & Admin Route
app.get("/viewnews", authenticate, async (req, res) => {
    try {
        const allnews = await News.find().sort({ createdAt: -1 });
        res.send(`
            <p>Logged in as: <strong>${req.user.name}</strong> (${req.user.role})</p>
            <h1>Global News Feed</h1>
            <nav><a href="/logout">Logout</a> ${req.user.role === 'admin' ? '| <a href="/submitnews">Add Story</a>' : ''}</nav>
            <hr>
            ${allnews.map(n => `
                <div style="margin-bottom: 20px; border-bottom: 1px solid #ddd; padding-bottom: 10px;">
                    <h3>${n.title}</h3>
                    <p>${n.description}</p>
                    <small>By ${n.author} on ${n.createdAt.toDateString()}</small>
                    ${req.user.role === 'admin' ? `
                        <div style="margin-top: 10px;">
                            <a href="/editnews/${n._id}" style="color: blue; margin-right: 10px;">Edit</a>
                            <a href="/deletenews/${n._id}" style="color: red;" onclick="return confirm('Delete this story?')">Delete</a>
                        </div>
                    ` : ''}
                </div>
            `).join('')}
            ${allnews.length === 0 ? '<p>No news stories yet.</p>' : ''}
            <br><a href="/">Home</a>
        `);
    } catch (err) {
        res.status(500).send("Error fetching news");
    }
});

app.listen(port, () => {
    console.log(`🚀 News Portal (RBAC) running at http://localhost:${port}`);
});
