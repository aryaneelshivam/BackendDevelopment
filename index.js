const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const session = require('express-session');
const jwt = require('jsonwebtoken'); 
const helmet = require('helmet');    

const app = express();
const port = 3000;
const JWT_SECRET = 'antigravity_secret_key_123';

// 1. SECURITY HEADERS (Helmet)
app.use(helmet());

// 2. LOGGING MIDDLEWARE (Placed at top to catch all requests)
app.use((req, res, next) => {
    console.log(`[LOG] ${new Date().toLocaleTimeString()} - ${req.method} ${req.url}`);
    next();
});

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser('secret_key_here'));

app.use(session({
    secret: 'my_session_secret',
    resave: false,
    saveUninitialized: true,
    cookie: { maxAge: 60000 }
}));

// 3. JWT VERIFICATION MIDDLEWARE
const authenticateToken = (req, res, next) => {
    const token = req.cookies.token || req.headers['authorization']?.split(' ')[1];

    if (!token) return res.status(401).send('<h1>401 Unauthorized</h1><p>Please <a href="/login">login</a> first.</p>');

    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) return res.status(403).send('<h1>403 Forbidden</h1><p>Invalid or expired token.</p>');
        req.user = user;
        next();
    });
};

// 4. RBAC MIDDLEWARE
const checkRole = (roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            return res.status(403).send(`<h1>Access Denied</h1><p>Requires role: ${roles.join(' or ')}</p>`);
        }
        next();
    };
};

// --- ROUTES ---

app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});

app.get('/about', (req, res) => {
    res.sendFile(__dirname + '/about.html');
});

app.get('/contact', (req, res) => {
    res.sendFile(__dirname + '/contact.html');
});

app.get('/login', (req, res) => {
    res.sendFile(__dirname + '/login.html');
});

app.get('/style.css', (req, res) => {
    res.sendFile(__dirname + '/style.css');
});

// LOGIN LOGIC (Issues JWT)
app.post('/login', (req, res) => {
    const { email, password } = req.body;

    // RBAC Logic: Emails with 'admin' get admin role
    let role = 'user';
    if (email.includes('admin')) role = 'admin';

    const token = jwt.sign({ email, role }, JWT_SECRET, { expiresIn: '1h' });

    res.cookie('token', token, { httpOnly: true });

    res.send(`
        <h1>Login Successful!</h1>
        <p>Logged in as: <strong>${email}</strong> (Role: ${role})</p>
        <nav>
            <a href="/profile">View Profile</a> | 
            <a href="/admin">Admin Panel</a> |
            <a href="/">Home</a>
        </nav>
    `);
});

// PROTECTED ROUTES
app.get('/profile', authenticateToken, (req, res) => {
    res.send(`
        <h1>User Profile</h1>
        <p>Email: ${req.user.email}</p>
        <p>Role: ${req.user.role}</p>
        <a href="/">Back Home</a> | <a href="/logout">Logout</a>
    `);
});

app.get('/admin', authenticateToken, checkRole(['admin']), (req, res) => {
    res.send(`
        <h1>Admin Panel</h1>
        <p>Welcome, Master Admin ${req.user.email}!</p>
        <a href="/">Back Home</a> | <a href="/logout">Logout</a>
    `);
});

app.get('/logout', (req, res) => {
    res.clearCookie('token');
    res.redirect('/');
});

// OTHER DEMO ROUTES (from previous session)
app.get('/visit-counter', (req, res) => {
    req.session.views = (req.session.views || 0) + 1;
    res.send(`You have visited this page ${req.session.views} times (Session).`);
});

app.listen(port, () => {
    console.log(`🚀 Final Security-hardened Server running at http://localhost:${port}`);
});
