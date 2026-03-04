import { Play, Info } from 'lucide-react';

const HeroBanner = ({ movie }) => {
    // TasteDive doesn't provide large banner images easily, so we use a fallback if needed
    // But let's assume we can query an image placeholder based on title or just use a dark gradient with text

    if (!movie) {
        return (
            <div className="h-[70vh] w-full bg-netflix-dark flex items-center justify-center">
                <div className="animate-pulse bg-gray-800 h-[70vh] w-full"></div>
            </div>
        );
    }

    // Generate a random gradient for aesthetic if no image is provided by API
    return (
        <div className="relative h-[80vh] w-full bg-netflix-dark">
            {/* Background Image Placeholder or Gradient */}
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent z-10"></div>

            {/* Fallback image cover for the demo since TasteDive results might lack high-res posters */}
            <img
                className="absolute inset-0 w-full h-full object-cover opacity-60"
                src={`https://source.unsplash.com/random/1920x1080/?movie,${movie.Name.replace(' ', ',')}`}
                alt={movie.Name}
                onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=1920&auto=format&fit=crop';
                }}
            />

            <div className="absolute inset-0 bg-gradient-to-t from-netflix-black via-transparent to-transparent z-10"></div>

            <div className="absolute top-[30%] left-4 md:left-12 z-20 w-full md:w-[45%] text-white">
                <h1 className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg">{movie.Name}</h1>

                <div className="flex items-center gap-4 mb-6">
                    <span className="text-green-400 font-semibold">{Math.floor(Math.random() * 20) + 80}% Match</span>
                    <span className="text-gray-300 border border-gray-500 px-1 text-sm bg-black/40">HD</span>
                </div>

                <p className="text-gray-200 text-sm md:text-lg mb-8 line-clamp-3 drop-shadow-md">
                    {movie.wTeaser || "An amazing title that you must watch. Dive into the world of entertainment with KodFlix's premium collection."}
                </p>

                <div className="flex items-center gap-3">
                    <button className="flex items-center gap-2 bg-white text-black px-6 py-2 rounded font-bold hover:bg-gray-200 transition">
                        <Play className="w-5 h-5 fill-black" /> Play
                    </button>
                    <button className="flex items-center gap-2 bg-gray-500/70 text-white px-6 py-2 rounded font-bold hover:bg-gray-500 transition">
                        <Info className="w-5 h-5" /> More Info
                    </button>
                </div>
            </div>
        </div>
    );
};

export default HeroBanner;
