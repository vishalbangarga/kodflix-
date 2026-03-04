import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const MovieRow = ({ title, movies }) => {
    const rowRef = useRef(null);

    const slide = (offset) => {
        if (rowRef.current) {
            rowRef.current.scrollLeft += offset;
        }
    };

    if (!movies || movies.length === 0) return null;

    return (
        <div className="px-4 md:px-12 relative group">
            <h2 className="text-white text-xl md:text-2xl font-bold mb-4">{title}</h2>

            {/* Left Chevron */}
            <div
                onClick={() => slide(-500)}
                className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 z-40 bg-black/50 h-full w-12 items-center justify-center opacity-0 group-hover:opacity-100 transition duration-300 cursor-pointer hover:bg-black/80"
            >
                <ChevronLeft className="w-8 h-8 text-white" />
            </div>

            <div
                ref={rowRef}
                className="flex gap-4 overflow-x-auto scrollbar-hide scroll-smooth pb-4"
            >
                {movies.map((movie, index) => (
                    <div
                        key={index}
                        className="flex-none w-[160px] md:w-[220px] transition duration-300 transform hover:scale-105 hover:z-30 cursor-pointer relative rounded-md overflow-hidden bg-netflix-dark"
                    >
                        {/* Poster fallback since TasteDive API usually returns Wikipedia links rather than posters directly */}
                        <div className="aspect-[2/3] w-full bg-zinc-800 relative">
                            <img
                                className="w-full h-full object-cover"
                                src={`https://source.unsplash.com/random/400x600/?cinema,${movie.Name.replace(' ', ',')}`}
                                alt={movie.Name}
                                onError={(e) => {
                                    e.target.src = 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=400&auto=format&fit=crop';
                                }}
                            />
                            <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
                                <p className="text-white text-sm font-bold truncate w-full">{movie.Name}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Right Chevron */}
            <div
                onClick={() => slide(500)}
                className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 z-40 bg-black/50 h-full w-12 items-center justify-center opacity-0 group-hover:opacity-100 transition duration-300 cursor-pointer hover:bg-black/80"
            >
                <ChevronRight className="w-8 h-8 text-white" />
            </div>
        </div>
    );
};

export default MovieRow;
