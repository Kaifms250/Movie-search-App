import React, { useState, useEffect } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import Lenis from "@studio-freight/lenis";

export default function App() {
  const [movies, setMovies] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [query, setQuery] = useState("");
  const apiKey = "7ccabf53"; // Replace with your OMDB API key

  // Initialize Lenis for smooth scrolling
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => t,
      smooth: true,
    });
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  }, []);

  // Fetch default movies (popular categories)
  const categories = ["Action", "Horror", "Comedy"];
  const [categoryMovies, setCategoryMovies] = useState({});
  const fetchCategoryMovies = async (category) => {
    try {
      const res = await axios.get(
        `https://www.omdbapi.com/?s=${category}&apikey=${apiKey}`
      );
      if (res.data.Search) {
        setCategoryMovies((prev) => ({
          ...prev,
          [category]: res.data.Search.slice(0, 5),
        }));
      }
    } catch (err) {
      console.error(err);
    }
  };
  useEffect(() => {
    categories.forEach((cat) => fetchCategoryMovies(cat));
  }, []);

  // Search movies
  const handleSearch = async () => {
    if (!query) return;
    try {
      const res = await axios.get(
        `https://www.omdbapi.com/?s=${query}&apikey=${apiKey}`
      );
      setMovies(res.data.Search || []);
      setCategoryMovies({});
    } catch (err) {
      console.error(err);
    }
  };

  // Movie details for pop-out
  const fetchMovieDetails = async (imdbID) => {
    try {
      const res = await axios.get(
        `https://www.omdbapi.com/?i=${imdbID}&apikey=${apiKey}`
      );
      setSelectedMovie(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const saveToFavorites = (movie) => {
    if (!favorites.find((f) => f.imdbID === movie.imdbID)) {
      setFavorites([...favorites, movie]);
    }
  };

  return (
    <div className="bg-gradient-to-br from-black via-gray-900 to-gray-800 min-h-screen text-white">
      {/* Header */}
      <header className="flex justify-between items-center px-10 py-6 border-b border-gray-700 sticky top-0 bg-gray-900 z-50">
        <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-red-500">
          CineFun
        </h1>
        <div className="flex gap-4">
          <button className="px-4 py-2 bg-purple-600 hover:bg-purple-500 rounded-lg cursor-pointer">
            Profile
          </button>
          <button className="px-4 py-2 bg-yellow-500 hover:bg-yellow-400 rounded-lg cursor-pointer">
            Favorites
          </button>
        </div>
      </header>

      {/* Hero & Search */}
      <section className="text-center py-16 px-5">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Discover Movies Like Never Before
        </h2>
        <div className="flex justify-center mb-12">
          <input
            type="text"
            placeholder="Search for a movie..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="px-6 py-4 rounded-l-full bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 w-72 md:w-96"
          />
          <button
            onClick={handleSearch}
            className="px-6 py-4 rounded-r-full bg-purple-600 hover:bg-purple-500 transition cursor-pointer font-bold"
          >
            Search
          </button>
        </div>

        {/* Search Results */}
        {movies.length > 0 && (
          <motion.div
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 px-10"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.2 } },
            }}
          >
            {movies.map((movie) => (
              <motion.div
                key={movie.imdbID}
                className="w-full h-64 bg-gray-700 rounded-lg overflow-hidden shadow-lg flex flex-col cursor-pointer relative"
                whileHover={{ scale: 1.05 }}
                onClick={() => fetchMovieDetails(movie.imdbID)}
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
              >
                <img
                  src={movie.Poster}
                  alt={movie.Title}
                  className="w-full h-44 object-cover"
                />
                <div className="p-2 text-center">
                  <h3 className="text-sm font-bold truncate">{movie.Title}</h3>
                  <p className="text-xs text-gray-300">{movie.Year}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </section>

      {/* Category Sections */}
      {Object.keys(categoryMovies).map((cat) => (
        <section key={cat} className="px-10 py-10">
          <h3 className="text-2xl font-bold mb-6 text-purple-400">{cat}</h3>
          <motion.div
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              hidden: { opacity: 0, y: 50, scale: 0.9 },
              visible: {
                opacity: 1,
                y: 0,
                scale: 1,
                transition: { staggerChildren: 0.15, type: "spring", stiffness: 50 },
              },
            }}
          >
            {categoryMovies[cat]?.map((movie) => (
              <motion.div
                key={movie.imdbID}
                className="w-full h-64 bg-gray-700 rounded-lg overflow-hidden shadow-lg flex flex-col cursor-pointer relative"
                whileHover={{ scale: 1.05 }}
                onClick={() => fetchMovieDetails(movie.imdbID)}
              >
                <img
                  src={movie.Poster}
                  alt={movie.Title}
                  className="w-full h-44 object-cover"
                />
                <div className="p-2 text-center">
                  <h3 className="text-sm font-bold truncate">{movie.Title}</h3>
                  <p className="text-xs text-gray-300">{movie.Year}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </section>
      ))}

      {/* Favorites Section */}
      <section className="px-10 py-16 bg-gradient-to-r from-purple-900 via-purple-800 to-purple-900 rounded-xl mx-10 my-10 shadow-2xl">
        <h2 className="text-3xl font-bold text-center mb-10 text-yellow-400">
          Your Favorites
        </h2>
        {favorites.length === 0 ? (
          <p className="text-center text-gray-300">No favorites added yet!</p>
        ) : (
          <div className="flex overflow-x-auto gap-6 py-4">
            {favorites.map((movie) => (
              <motion.div
                key={movie.imdbID}
                className="flex-shrink-0 w-64 bg-gray-800 rounded-lg shadow-lg cursor-pointer"
                whileHover={{ scale: 1.05 }}
              >
                <img
                  src={movie.Poster}
                  alt={movie.Title}
                  className="w-full h-80 object-cover rounded-t-lg"
                />
                <div className="p-4 text-center">
                  <h3 className="text-lg font-bold">{movie.Title}</h3>
                  <p className="text-sm text-gray-300">{movie.Year}</p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </section>

      {/* Pop-out Info Overlay */}
      <AnimatePresence>
        {selectedMovie && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.4 }}
            className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gray-900 bg-opacity-95 text-gray-300 p-6 flex flex-col justify-start rounded-lg z-50 shadow-2xl"
          >
            <h3 className="text-2xl font-bold mb-2">{selectedMovie.Title}</h3>
            <p className="text-sm mb-1"><strong>Year:</strong> {selectedMovie.Year}</p>
            <p className="text-sm mb-1"><strong>Genre:</strong> {selectedMovie.Genre}</p>
            <p className="text-sm mb-1"><strong>Director:</strong> {selectedMovie.Director}</p>
            <p className="text-sm mb-1"><strong>IMDB:</strong> {selectedMovie.imdbRating}</p>
            <p className="text-xs mt-2">{selectedMovie.Plot}</p>
            <button
              onClick={() => setSelectedMovie(null)}
              className="mt-auto px-4 py-2 bg-red-600 rounded-lg hover:bg-red-500 cursor-pointer"
            >
              Close
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-16 px-10 mt-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <h4 className="text-xl font-bold mb-4">CineFun</h4>
            <p className="text-gray-400">
              CineFun is your ultimate movie hub. Discover, explore, and enjoy
              your favorite movies anytime.
            </p>
          </div>
          <div>
            <h4 className="text-xl font-bold mb-4">Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li className="hover:text-yellow-400 cursor-pointer">Home</li>
              <li className="hover:text-yellow-400 cursor-pointer">Favorites</li>
              <li className="hover:text-yellow-400 cursor-pointer">Profile</li>
              <li className="hover:text-yellow-400 cursor-pointer">About</li>
            </ul>
          </div>
          <div>
            <h4 className="text-xl font-bold mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center cursor-pointer hover:bg-blue-500">F</div>
              <div className="w-10 h-10 bg-pink-600 rounded-full flex items-center justify-center cursor-pointer hover:bg-pink-500">I</div>
              <div className="w-10 h-10 bg-blue-400 rounded-full flex items-center justify-center cursor-pointer hover:bg-blue-300">T</div>
            </div>
          </div>
        </div>
        <p className="text-center mt-10 text-gray-500">
          🎬 CineFun © 2025 | Built with React & Framer Motion
        </p>
      </footer>
    </div>
  );
}
