const express = require('express');
const cookieParser = require('cookie-parser');
const app = express();

app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.send(`
        <h1>Express Cookie Demo</h1>
        <ul>
            <li><a href="/set">Set a Test Cookie</a></li>
            <li><a href="/get">Get All Cookies</a></li>
            <li><a href="/delete">Delete Test Cookie</a></li>
        </ul>
        <hr>
        <h2>Remember Username</h2>
        <form action="/login" method="POST">
            <input type="text" name="username" placeholder="Enter username" required>
            <button type="submit">Login & Remember Me</button>
        </form>
        <p><a href="/profile">View Profile (Check Remembered User)</a></p>
        <p><a href="/logout">Logout (Clear Username Cookie)</a></p>
    `);
});

// 1. Set Cookie
app.get('/set', (req, res) => {
    res.cookie('testCookie', 'HelloExpress', { maxAge: 24 * 60 * 60 * 1000 });
    res.send('Cookie "testCookie" has been set. <a href="/">Back</a>');
});

// 2. Get Cookie
app.get('/get', (req, res) => {
    // Cookies are available in req.cookies thanks to cookie-parser
    console.log('Cookies:', req.cookies);
    res.send(`
        <h3>All Cookies:</h3>
        <pre>${JSON.stringify(req.cookies, null, 2)}</pre>
        <a href="/">Back</a>
    `);
});

// 3. Delete Cookie
app.get('/delete', (req, res) => {
    // Clearing a cookie named 'testCookie'
    res.clearCookie('testCookie');
    res.send('Cookie "testCookie" has been deleted. <a href="/">Back</a>');
});

// 4. Remember Username using Cookies
app.post('/login', (req, res) => {
    const username = req.body.username;
    // Store username in a cookie for 30 days
    res.cookie('rememberedUser', username, { maxAge: 30 * 24 * 60 * 60 * 1000, httpOnly: true });
    res.send(`User ${username} logged in and remembered! <a href="/profile">Go to Profile</a>`);
});

app.get('/profile', (req, res) => {
    const username = req.cookies.rememberedUser;
    if (username) {
        res.send(`<h1>Welcome back, ${username}!</h1> <a href="/">Home</a>`);
    } else {
        res.send('<h1>No user remembered.</h1> <a href="/">Home</a>');
    }
});

app.get('/logout', (req, res) => {
    res.clearCookie('rememberedUser');
    res.redirect('/');
});

app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});
