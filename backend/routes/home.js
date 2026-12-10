const express = require('express');
const { pool } = require('../database');

const router = express.Router();

// GET all posts
router.get('/', async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT * FROM posts ORDER BY date DESC, id DESC'
        );

        res.json(result.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({
            error: 'Failed to fetch posts'
        });
    }
});

// POST a new post
router.post('/', async (req, res) => {
    const { body } = req.body;

    if (typeof body !== 'string' || !body.trim()) {
        return res.status(400).json({
            error: 'Post body is required'
        });
    }

    try {
        const result = await pool.query(
            'INSERT INTO posts (body) VALUES ($1) RETURNING *',
            [body.trim()]
        );

        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({
            error: 'Failed to add post'
        });
    }
});

// DELETE all posts
router.delete('/', async (req, res) => {
    try {
        const result = await pool.query('DELETE FROM posts');

        res.status(200).json({
            message: 'All posts deleted successfully',
            deletedCount: result.rowCount
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({
            error: 'Failed to delete posts'
        });
    }
});

module.exports = router;