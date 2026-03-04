import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import HeroBanner from '../components/HeroBanner';
import MovieRow from '../components/MovieRow';
import axios from 'axios';

const Dashboard = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    const [trending, setTrending] = useState([]);
    const [popular, setPopular] = useState([]);
    const [topRated, setTopRated] = useState([]);
    const [tvShows, setTvShows] = useState([]);

    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }

        const fetchData = async () => {
            try {
                const [trendingRes, popularRes, topRatedRes, tvShowsRes] = await Promise.all([
                    axios.get('/api/movies/trending'),
                    axios.get('/api/movies/popular'),
                    axios.get('/api/movies/top-rated'),
                    axios.get('/api/movies/tv/popular')
                ]);

                setTrending(trendingRes.data);
                setPopular(popularRes.data);
                setTopRated(topRatedRes.data);
                setTvShows(tvShowsRes.data);
            } catch (error) {
                console.error("Error fetching movies", error);
                if (error.response?.status === 401) {
                    navigate('/login');
                }
            }
        };

        fetchData();
    }, [user, navigate]);

    return (
        <div className="bg-netflix-black min-h-screen text-white overflow-x-hidden">
            <Navbar />

            {/* Passing the first trending movie as the hero banner */}
            <HeroBanner movie={trending[0]} />

            <div className="pb-24 -mt-24 relative z-20 space-y-8">
                <MovieRow title="Trending Now" movies={trending} />
                <MovieRow title="Popular Movies" movies={popular} />
                <MovieRow title="Top Rated" movies={topRated} />
                <MovieRow title="Popular TV Shows" movies={tvShows} />
            </div>
        </div>
    );
};

export default Dashboard;
