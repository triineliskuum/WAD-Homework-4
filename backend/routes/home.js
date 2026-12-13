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

// GET a single post by id
router.get('/:id', async (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            error: 'Invalid post id'
        });
    }

    try {
        const result = await pool.query(
            'SELECT * FROM posts WHERE id = $1',
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                error: 'Post not found'
            });
        }

        res.json(result.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({
            error: 'Failed to fetch post'
        });
    }
});

// UPDATE a post by id
router.put('/:id', async (req, res) => {
    const id = Number(req.params.id);
    const { body } = req.body;

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            error: 'Invalid post id'
        });
    }

    if (typeof body !== 'string' || !body.trim()) {
        return res.status(400).json({
            error: 'Post body is required'
        });
    }

    try {
        const result = await pool.query(
            'UPDATE posts SET body = $1 WHERE id = $2 RETURNING *',
            [body.trim(), id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                error: 'Post not found'
            });
        }

        res.json(result.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({
            error: 'Failed to update post'
        });
    }
});

// DELETE a single post by id
router.delete('/:id', async (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            error: 'Invalid post id'
        });
    }

    try {
        const result = await pool.query(
            'DELETE FROM posts WHERE id = $1 RETURNING id',
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                error: 'Post not found'
            });
        }

        res.status(200).json({
            message: 'Post deleted successfully',
            id: result.rows[0].id
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({
            error: 'Failed to delete post'
        });
    }
});

module.exports = router;