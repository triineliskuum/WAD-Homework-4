const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { pool } = require('../database');

const router = express.Router();

const createToken = (user) => {
    return jwt.sign(
        { id: user.id, email: user.email },
        process.env.JWT_SECRET,
        { expiresIn: '1h' }
    );
};

router.post('/signup', async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ message: 'Email and password are required' });
    }

    try {
        const existingUser = await pool.query(
            'SELECT * FROM users WHERE email = $1', 
            [email]
        );
        if (existingUser.rows.length > 0) {
            return res.status(400).json({ message: 'Email already in use' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const result = await pool.query(
            'INSERT INTO users (email, password) VALUES ($1, $2) RETURNING id, email', 
            [email, hashedPassword]
        );

        const user = result.rows[0];
        const token = createToken(user);

        res.cookie('token', token, { httpOnly: true, maxAge: 3600000 });

        res.status(201).json({ user });
        
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error occurred while signing up' });
    }
});

router.post('/login', async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ message: 'Email and password are required' });
    }
    try {
        const result = await pool.query(
            'SELECT * FROM users WHERE email = $1', 
            [email]
        );

        const user = result.rows[0];
        if (!user) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }

        const token = createToken(user);

        res.cookie('token', token, {
            httpOnly: true,
            maxAge: 3600000
        });

        res.status(200).json({ user: { id: user.id, email: user.email } });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error occurred while logging in' });
    }
});

router.post('/logout', (req, res) => {
    res.clearCookie('token');
    res.status(200).json({ message: 'Logged out successfully' });
});

router.get('/authenticated', (req, res) => {
  const token = req.cookies.token;

  if (!token) {
    return res.status(200).json({ authenticated: false });
  }
  try {
    jwt.verify(token, process.env.JWT_SECRET);
    res.status(200).json({ authenticated: true });
    } catch (err) {
    res.status(401).json({ authenticated: false });
  }
});

module.exports = router;