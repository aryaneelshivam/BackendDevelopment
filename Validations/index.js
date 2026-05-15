const express = require('express');
const app = express();
const path = require('path');
const { body, validationResult } = require('express-validator'); //importing validation methods from express-validator

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Using express-validator for cleaner logic middleware
const registrationValidation = [
    body('name').notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Please enter a valid email').normalizeEmail(),
    body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters').matches(/\d/).withMessage('Password must contain at least one number'),
    body('mobile').isMobilePhone('any').withMessage('Invalid mobile number format').isLength({ min: 10, max: 10 }).withMessage('Mobile number must be 10 digits')
];

app.post('/register', registrationValidation, (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        // Map the errors to a simple array of messages for the frontend
        const errorMessages = errors.array().map(err => err.msg);
        return res.status(400).json({ success: false, errors: errorMessages });
    }

    res.json({ success: true, message: "Registration successful using library!" });
});

app.listen(3001, () => {
    console.log("Server running on http://localhost:3000");
});
