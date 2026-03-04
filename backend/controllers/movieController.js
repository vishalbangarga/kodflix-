import axios from 'axios';

// TasteDive API Base URL
const TASTEDIVE_URL = 'https://tastedive.com/api/similar';

// Helper to fetch from tastedive
const fetchTasteDive = async (query, type = 'movie') => {
    try {
        const response = await axios.get(TASTEDIVE_URL, {
            params: {
                q: query,
                type: type,
                info: 1,
                k: process.env.TASTEDIVE_API_KEY
            }
        });
        return response.data.Similar.Results;
    } catch (error) {
        console.error("TasteDive API Error:", error.message);
        throw new Error('Failed to fetch from TasteDive');
    }
};

// Since TasteDive doesn't have exact "trending" endpoints like TMDB, 
// we'll mock these categories by searching for popular base queries

export const getTrendingMovies = async (req, res) => {
    try {
        const results = await fetchTasteDive('avengers, inception, interstellar', 'movie');
        res.json(results);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getPopularMovies = async (req, res) => {
    try {
        const results = await fetchTasteDive('the dark knight, pulp fiction, fight club', 'movie');
        res.json(results);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getTopRatedMovies = async (req, res) => {
    try {
        const results = await fetchTasteDive('the godfather, schindler list, 12 angry men', 'movie');
        res.json(results);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getPopularTvShows = async (req, res) => {
    try {
        const results = await fetchTasteDive('breaking bad, game of thrones, stranger things', 'show');
        res.json(results);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getMovieById = async (req, res) => {
    // TasteDive searches by text, so we'll treat 'id' as 'query'
    const query = req.params.id;
    try {
        const response = await axios.get(TASTEDIVE_URL, {
            params: {
                q: query,
                type: 'movie',
                info: 1,
                k: process.env.TASTEDIVE_API_KEY
            }
        });
        // Check if Info array has the queried movie details
        const info = response.data.Similar.Info[0];
        res.json(info || { message: "Not found", title: query });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
