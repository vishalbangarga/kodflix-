import express from 'express';
import { verifyToken } from '../middleware/verifyToken.js';
import {
    getTrendingMovies,
    getPopularMovies,
    getTopRatedMovies,
    getPopularTvShows,
    getMovieById
} from '../controllers/movieController.js';

const router = express.Router();

// All movie routes are protected
router.use(verifyToken);

router.get('/trending', getTrendingMovies);
router.get('/popular', getPopularMovies);
router.get('/top-rated', getTopRatedMovies);
router.get('/tv/popular', getPopularTvShows);
router.get('/:id', getMovieById); // Uses string query instead of ID for TasteDive

export default router;
