import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

const Signup = () => {
    const { register } = useContext(AuthContext);
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        phone: '',
        password: ''
    });
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await register(formData);
            navigate('/login');
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed');
        }
    };

    return (
        <div className="relative h-screen w-full bg-cover bg-center" style={{ backgroundImage: "url('https://assets.nflxext.com/ffe/siteui/vlv3/f841d4c7-10e1-40af-bcae-07a3f8dc141a/f6d7434e-d6de-4185-a6d4-c77a2d08737b/US-en-20220502-popsignuptwoweeks-perspective_alpha_website_medium.jpg')" }}>
            <div className="absolute inset-0 bg-black bg-opacity-60 flex flex-col justify-center items-center">

                {/* Logo PlaceHolder */}
                <div className="absolute top-4 left-4 md:top-8 md:left-8">
                    <h1 className="text-netflix-red text-4xl font-bold tracking-wider cursor-pointer">KODFLIX</h1>
                </div>

                <div className="bg-black bg-opacity-80 p-10 md:p-16 rounded-xl w-full max-w-md">
                    <h2 className="text-3xl font-bold mb-8 text-white text-center">Sign Up</h2>

                    {error && <div className="bg-netflix-red text-white p-3 rounded mb-4 text-sm">{error}</div>}

                    <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-black">
                        <input
                            type="text"
                            name="username"
                            placeholder="Username"
                            className="p-3 rounded bg-zinc-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-500"
                            onChange={handleChange} required
                        />
                        <input
                            type="email"
                            name="email"
                            placeholder="Email"
                            className="p-3 rounded bg-zinc-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-500"
                            onChange={handleChange} required
                        />
                        <input
                            type="text"
                            name="phone"
                            placeholder="Phone (Optional)"
                            className="p-3 rounded bg-zinc-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-500"
                            onChange={handleChange}
                        />
                        <input
                            type="password"
                            name="password"
                            placeholder="Password"
                            className="p-3 rounded bg-zinc-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-500"
                            onChange={handleChange} required
                        />

                        <button type="submit" className="bg-netflix-red text-white font-bold p-3 rounded mt-6 hover:bg-red-700 transition duration-300">
                            Sign Up
                        </button>
                    </form>

                    <p className="mt-8 text-gray-400 text-center">
                        Already have an account? <Link to="/login" className="text-white hover:underline">Sign In now</Link>.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Signup;
