import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { LogOut, Search, Bell, User as UserIcon } from 'lucide-react';

const Navbar = () => {
    const { logout, user } = useContext(AuthContext);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 0) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    return (
        <nav className={`fixed w-full z-50 flex justify-between items-center px-4 md:px-12 py-4 transition-colors duration-300 ${isScrolled ? 'bg-netflix-black' : 'bg-gradient-to-b from-black/80 to-transparent'}`}>
            <div className="flex items-center gap-8">
                <h1 className="text-netflix-red text-2xl md:text-3xl font-bold tracking-wider cursor-pointer">KODFLIX</h1>
                <ul className="hidden md:flex gap-4 text-sm font-medium text-gray-300">
                    <li className="text-white cursor-pointer select-none">Home</li>
                    <li className="cursor-pointer hover:text-gray-400 select-none transition">TV Shows</li>
                    <li className="cursor-pointer hover:text-gray-400 select-none transition">Movies</li>
                    <li className="cursor-pointer hover:text-gray-400 select-none transition">New & Popular</li>
                    <li className="cursor-pointer hover:text-gray-400 select-none transition">My List</li>
                </ul>
            </div>

            <div className="flex items-center gap-4 text-white">
                <Search className="w-5 h-5 cursor-pointer hidden sm:block" />
                <Bell className="w-5 h-5 cursor-pointer hidden sm:block" />
                <div className="flex items-center gap-2 cursor-pointer group relative">
                    <div className="w-8 h-8 rounded bg-gray-600 flex items-center justify-center">
                        <UserIcon className="w-5 h-5" />
                    </div>
                    <div className="hidden group-hover:block absolute top-10 right-0 bg-black border border-gray-800 rounded p-4 w-48 shadow-xl">
                        <div className="text-gray-300 text-sm mb-4">Hello, {user?.username}</div>
                        <button
                            onClick={logout}
                            className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition w-full text-left"
                        >
                            <LogOut className="w-4 h-4" /> Sign out of KodFlix
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
