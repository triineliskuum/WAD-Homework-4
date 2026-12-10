const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const { initDatabase } = require('./database');
const homeRoutes = require('./routes/home');
require('dotenv').config();

const app = express();

app.use(cors({
    origin: 'http://localhost:8080',
    credentials: true
}));

app.use(express.json());
app.use(cookieParser());

app.use('/api/posts', homeRoutes)

app.get('/', (req, res) => {
    res.json({ message: 'Backend is running!' });
});

const PORT = process.env.PORT || 3000;

initDatabase()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    })
    .catch((err) => {
        console.error('Database error:', err.message);
        process.exit(1);
    });