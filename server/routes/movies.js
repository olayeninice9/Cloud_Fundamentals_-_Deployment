const express = require('express');
const router = express.Router();
const Movie = require('../models/Movies');
const mongoose = require('mongoose');

// GET all movies
router.get('/', async (req, res) => {
    try {
        if (mongoose.connection.readyState !== 1) {
            // If DB isn't connected, return an empty array quickly so the frontend doesn't hang
            return res.json([]);
        }
        const movies = await Movie.find();
        res.json(movies);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// GET single movie by ID
router.get('/:id', async (req, res) => {
    try {
        const movie = await Movie.findById(req.params.id);
        if (!movie) {
            return res.status(404).json({ message: 'Movie not found' });
        }
        res.json(movie);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST create new movie
router.post('/', async (req, res) => {
    const movie = new Movie({
        title: req.body.title,
        description: req.body.description,
        posterURL: req.body.posterURL,
        rating: req.body.rating,
        trailerLink: req.body.trailerLink,
        year: req.body.year
    });

    try {
        const newMovie = await movie.save();
        res.status(201).json(newMovie);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// PUT update movie
router.put('/:id', async (req, res) => {
    try {
        const movie = await Movie.findById(req.params.id);
        if (!movie) {
            return res.status(404).json({ message: 'Movie not found' });
        }

        // Update fields
        movie.title = req.body.title || movie.title;
        movie.description = req.body.description || movie.description;
        movie.posterURL = req.body.posterURL || movie.posterURL;
        movie.rating = req.body.rating || movie.rating;
        movie.trailerLink = req.body.trailerLink || movie.trailerLink;
        movie.year = req.body.year || movie.year;

        const updatedMovie = await movie.save();
        res.json(updatedMovie);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// DELETE movie
router.delete('/:id', async (req, res) => {
    try {
        const movie = await Movie.findById(req.params.id);
        if (!movie) {
            return res.status(404).json({ message: 'Movie not found' });
        }
        await movie.deleteOne();
        res.json({ message: 'Movie deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;