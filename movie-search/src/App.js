import React, { useState, useEffect, useRef, useMemo, useCallback } from "react";

const OMDB_API_KEY = "7ccabf53";
const FALLBACK_POSTER =
  "https://via.placeholder.com/400x225/1C1A27/CCC3D8?text=No+Poster";

const INITIAL_MOVIES = [
  {
    id: "midnight-protocol",
    title: "Midnight Protocol",
    year: 2026,
    runtime: "2h 14m",
    rating: 8.6,
    genre: "Sci-Fi",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrDSsL6wRT3zr5E3SZijxp4U1oaBaWsa36ZzzvtERQk1IOdjtmO3yZrqQI3ywcG8UxRo6Ny8wsLgznJOdY4hadUBVK5FgLxnvZHNt4xPAkfyrtG4_ETQPe8hmf6LuRN7h2Zlt2v1n2ZQy2CW_5iG4nnfc44SZ-BUviwtH3yMm_D55095rrrRWYhGySALT9B8IAHACPt5Dp2Fpf5zo9wf4yiPNtJ4iodTdzPumKqbLk1XD72G6D8uB9uDO6KbLhoNiQ",
    director: "Elena Vance",
    cast: "Devon Cole, Hana Sato",
    synopsis:
      "A disgraced acoustic engineer decodes a hidden broadcast beneath Neo-Chicago, uncovering a city-wide memory heist before dawn.",
    favorite: false,
  },
  {
    id: "bridge-velocity",
    title: "Bridge Velocity",
    year: 2025,
    runtime: "2h 04m",
    rating: 8.1,
    genre: "Action",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrDzU2kt0KMRXx-CP2nXYxuJ7ffp-7ao5PbCHnhcVBvYjyIFt2SNVS2xLFN62Es_nxsMLgALnhnmNxtUJYPybjdsm8gqU_zlT7I8MRJNhoUwryS-vs5VErarD1jEkCgeB-5gTcodopDeca6tk59xhPgl3ZO75G3wWwBMVoTgpRQll4Ijkft-uuBKqMlPscyfbay-Lokzob9-A8hWmaRjROdD_qC_H6varTYUCquJvGFEWF6T7i3g8LPNow",
    director: "Marcus Thorne",
    cast: "Liam Mercer, Sofia Cruz",
    synopsis:
      "When a convoy carrying classified telemetry is hijacked mid-crossing, a stunt driver has twelve minutes to outrun a collapsing suspension bridge.",
    favorite: true,
  },
  {
    id: "skyline-standoff",
    title: "Skyline Standoff",
    year: 2024,
    runtime: "1h 58m",
    rating: 7.9,
    genre: "Action",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrCqu60-zPBEk3bWeC_r3pNdirS1gMUzXoUYTogoN_ixOEs0ZMOfqfz8OX-Jdb_zIZ5aauF04a2KzXwtiPRYTLI7TCr_8HVT25XnSixOTdgNMJ8PygDPiK1MDfjmrC61Zb-zA4lPEAstzLMArxWv4lnEts9vqGQDXYIz7SSeYp4P7q-IhQvVf2D7j1ev2EAVYfcjOL0Rel_sKhEENoDh-o1PaogFCUhOrV26gHk_oPzzJQe6p8STgrhUUw",
    director: "Kenji Takahashi",
    cast: "Renji Sato, Claire Bennett",
    synopsis:
      "Two rival couriers trapped on a rain-slicked penthouse roof must form an uneasy alliance before sunrise.",
    favorite: false,
  },
  {
    id: "jade-courtyard",
    title: "Jade Courtyard",
    year: 2023,
    runtime: "2h 11m",
    rating: 8.5,
    genre: "Action",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrBPlFM_W7Vhj0iQz53LjBnlakSM3EV9Gpvay_C7_d7Olu81HNMuNl-OVFYayXDzkv2wTPUBs7zyoQcqFlfrNzULVlzUTWTIh3ZOUMvkbu3veTXZ-SkmjUj1WGCUtgoDW0oEX2xTGu0_eBan8WZU1dLu4RIBNweU1-ih34CV9U104EezuU_IvQxx6fAi1O9cQPIReeuRrIJvKW9Rx15hq54m_XxR_Nd1lhiF6YzTCYwH9L0zXpg7zheJmQ",
    director: "Mei-Ling Zhou",
    cast: "Wei Chen, Linnea Park",
    synopsis:
      "An exiled swordsmith defends a mountain sanctuary against a relentless syndicate in a single night of lantern-lit duels.",
    favorite: false,
  },
  {
    id: "red-canyon-run",
    title: "Red Canyon Run",
    year: 2022,
    runtime: "1h 52m",
    rating: 7.7,
    genre: "Action",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrA8UKFHlT1WyDgEg9vXB1ktbH62y4NKuN2bbCf-b3qS2tPHyKp6KgX8Fp04ulYBMfJASi3Mbr5cxPwmJx7SemekPxY-Rx94461-DJAnHemuyHkXgapIzbROq9KKZ7hgGhoUUNztYSLhkb4RYUr2jb-p8c07i-K4f6BEldC59gyI41lnSD78_iN7PWwPJbdjnbf08b-sR0fq2u1TlwuT9KUeqMqqWKNAXAvp2av3oz0AOVKVYeFFxVpxig",
    director: "Carlos Mendez",
    cast: "Owen Brooks, Maya Ortiz",
    synopsis:
      "A bush pilot navigates narrow desert canyons to rescue a stranded geological team ahead of an approaching storm.",
    favorite: false,
  },
  {
    id: "vault-zero",
    title: "Vault Zero",
    year: 2025,
    runtime: "2h 08m",
    rating: 8.3,
    genre: "Action",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrAtY-4L3AzZJObCByMco0nm5rbVvoPqyrzoraFE7mXjVh_AOZ9Za-G3eg6n7r4e5tHglYwVE_Y6B_Qk-LES65JJoxyR_o-qi7hVzUfhhNyu_qLhBV2rwtVeaGI3ez3ZzbTAxjlC3FHRmP6nNrw_jq44027SBEwVTW5iQ3nFRRUksCZnWKOuN-2DwV5L4Vj-H7ErHXkQu-UjprMry1ReXE6hrRkbGXug2uPZGawY58ZZTbTu5nfS3lvu9A",
    director: "Nadia Lindqvist",
    cast: "Julian Vance, Tariq Ali",
    synopsis:
      "An elite security architect breaks into her own underground vault to erase a compromised ledger before the morning audit.",
    favorite: false,
  },
  {
    id: "late-night-booth",
    title: "Late Night at Lou’s",
    year: 2024,
    runtime: "1h 42m",
    rating: 8.0,
    genre: "Comedy",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrDddvOZrcpbgQjISryiyH8XGqaAbFZjvi5xCglT_1rt6LsB5Gtfg-Er2eI2xa6nCY8xQD1IXP1Nmn_2RhXJ4K3zJw_C8e2Xf4av85fw373mw6OS3K88elHhNrxqm4EyjRdPBZZNVmvKPPIH5TJiWwAsnhMbrY68Sg5i1ZN0sxbPMaFNutY80OKZJznwstzHJ9iiz0vI44FiPwAN8UIQ15NsjAo_OmzBY2lWYVTlGkWTteol7NHoin3Vmw",
    director: "Samir Patel",
    cast: "Nora Ephron-Bell, Jake Miller",
    synopsis:
      "Four neighborhood regulars try to keep their favorite 24-hour diner afloat with an improvised midnight talent show.",
    favorite: true,
  },
  {
    id: "grand-bellhop",
    title: "The Grand Bellhop",
    year: 2023,
    runtime: "1h 49m",
    rating: 8.2,
    genre: "Comedy",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrCZaj8OQnGxgDkjSaguum5H9X0YpHhAzWolJ5HEiDDN2xMHIcSSJDPEH3vSYy_KAVnMlD91oltJQajQ-hu3CWuXtPJdchZR_xNA-hTDj0T45mxdkgHnRHKvPeIyhBWmNwoWeA3yXQW8B4YLyO4dF-z_CNpL8GcLjT1PI4WtKSdjbsnbLVXic1JqXl45d1APNome7nS63S2eX6PW7VUAg4Wy_PM05hvunifoJlliiWH7KXBz89WuGOvC5g",
    director: "Clara Moreau",
    cast: "Theo Laurent, Beatrice Finch",
    synopsis:
      "A meticulous hotel concierge juggles three eccentric wedding parties and a missing prize poodle over one chaotic weekend.",
    favorite: false,
  },
  {
    id: "coastal-detour",
    title: "Coastal Detour",
    year: 2021,
    runtime: "1h 36m",
    rating: 7.5,
    genre: "Comedy",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrBGcRFKxE4Ja9UzC16UXSQPu6-uIJKKoA2tlvwT-HRmg2ze7BWnznLyH999seuoA7CQrruELnbRVcj9HRtI9hJ8XProByWG_wgmt30kDQb5K0B5h235hPWeKnzZe_FSongXJlspD4ZCn4hY0sQALmRhXDXazfj4HBSgx9msB75B4e2-S1XqtyzMDbgKCocastJicpTg_s_h193qpPINoeU5Dixh-gMsaFCTdFAouRtJKDSoir71KkGtug",
    director: "Hannah Ross",
    cast: "Leo Vance, Chloe Kim",
    synopsis:
      "Two estranged siblings inherit a vintage convertible and must drive the Pacific coast together to claim the deed.",
    favorite: false,
  },
  {
    id: "candle-hall",
    title: "The Candle Hall",
    year: 2024,
    runtime: "1h 54m",
    rating: 8.1,
    genre: "Horror",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrCh9qy00e44slId7p8pnOWJ6z_OsfOqz1GnBhhA3ZwK8GTqY25Iai9NhIfIsuoczQ70pl9X0yzwIPQs6uwSJkcK1Aa_XEUY1IEw7DhIgsXPBa5tnfeGIXa2fYx32Kiu8knp4c7ysLOzlvIGXDyZXlSJH6uDyDp9bxLelBzElPzSQT_Ks-wYcXs-jNh-oXb6vdbyYgCD17lvJX_Edg9VMwmPvCHPFefVFmWWw4TSHtcj4ItN0KCi0Gv5",
    director: "Arthur Blackwood",
    cast: "Iris Sterling, Victor Hale",
    synopsis:
      "An archivist cataloging a shuttered Victorian estate discovers each portrait in the east wing ages only when the candles go out.",
    favorite: false,
  },
  {
    id: "pine-ridge-cabin",
    title: "Pine Ridge",
    year: 2023,
    runtime: "1h 46m",
    rating: 7.8,
    genre: "Horror",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrBfw06K8h1cO0M-cZRcvZKsEIvAAp4p4iGKONF1F83MKrSygvfqB4X-FjK1v6DA0ORx5N_azAJs-RJVn9ZCRynTGyqjdDS2W7f7oacv5uknO9CSMC2UBr-BAqFkK1fVqYzoqUn6CDqt88dqZBHqGlF-gUOMZulz4B9wts7TcyKPmvmpwznjqNMXC65VNgCsgl4Z6o1yX43LYtvq43KU_WFtl3mPDd6dnx-TLkcfLzS6jJleBAH6PJ_S",
    director: "Greta Solberg",
    cast: "Mina Lind, Jonas Berg",
    synopsis:
      "A winter caretaker at a remote timber cabin realizes the radio broadcasts from the valley are repeating from thirty years ago.",
    favorite: false,
  },
  {
    id: "orbital-horizon",
    title: "Orbital Horizon",
    year: 2025,
    runtime: "2h 26m",
    rating: 8.8,
    genre: "Sci-Fi",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrAM-ty4rCpITWLslabEELMmOf1YaNfNbryIgruI8cmO_kXDc9v4QvpmbVUd_1E573fnqpSyJXkLUR4iRtHaNJVD18xOYC28VYj6ps93DviH0N58Gp-ODxAuMxmlEf1vEhhWd4oAYGphQOJd4VswBGX577JgX47j6wDSATdnt7NqN9vGXPttBSMk90Bmyy2_4baLkpjBemBMSQknpZKjEmUc7hAIrRSTsVwVXWkqtDbEFo8in7k2pR-3",
    director: "David Okafor",
    cast: "Zoe Mercer, Anton Krane",
    synopsis:
      "A lone station commander orbiting a ringed gas giant intercepts a signal that rewrites the timeline of deep-space exploration.",
    favorite: false,
  },
];

const GENRES = [
  { label: "All Genres", value: "All" },
  { label: "Action", value: "Action" },
  { label: "Comedy", value: "Comedy" },
  { label: "Horror", value: "Horror" },
  { label: "Sci-Fi", value: "Sci-Fi" },
];

function MovieCard({ movie, onOpen, onToggleFavorite }) {
  return (
    <article
      role="button"
      tabIndex={0}
      onClick={() => onOpen(movie.id, false)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen(movie.id, false);
        }
      }}
      className="group relative flex flex-col rounded-md bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant overflow-hidden hover:-translate-y-0.5 hover:border-light-primary dark:hover:border-dark-primary transition-all duration-state-change ease-state-change cursor-pointer h-full"
    >
      <div className="relative aspect-video w-full bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest overflow-hidden">
        <img
          src={movie.image}
          alt={`${movie.title} film still`}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter ease-surface-enter"
        />
        <span className="absolute top-gutter-sm left-gutter-sm inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-dark-surface-container-lowest/90 text-dark-secondary font-mono text-mono-sm tabular-nums">
          <span
            className="material-symbols-outlined text-body-sm"
            aria-hidden="true"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            star
          </span>
          <span>{typeof movie.rating === "number" ? movie.rating.toFixed(1) : movie.rating || "—"}</span>
        </span>
        <button
          type="button"
          aria-label={movie.favorite ? "Remove from favorites" : "Save to favorites"}
          aria-pressed={movie.favorite}
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(movie.id);
          }}
          className={`absolute top-gutter-sm right-gutter-sm inline-flex items-center justify-center w-8 h-8 rounded-full bg-dark-surface-container-lowest/90 ${
            movie.favorite ? "text-dark-secondary" : "text-dark-on-surface"
          } hover:bg-dark-surface-container-high transition-colors duration-state-change ease-state-change`}
        >
          <span
            className="material-symbols-outlined text-body-lg"
            aria-hidden="true"
            style={{ fontVariationSettings: movie.favorite ? "'FILL' 1" : "'FILL' 0" }}
          >
            favorite
          </span>
        </button>
      </div>
      <div className="p-gutter-md flex flex-col justify-between gap-gutter-sm flex-1">
        <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
          {movie.title}
        </h3>
        <div className="flex items-center justify-between gap-gutter-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
          <span className="font-mono text-mono-sm tabular-nums">
            {movie.year}
            {movie.runtime ? ` · ${movie.runtime}` : ""}
          </span>
          <span className="font-label text-label-md text-light-primary dark:text-dark-primary">
            {movie.genre}
          </span>
        </div>
      </div>
    </article>
  );
}

function MovieSection({ title, movies, onOpen, onToggleFavorite }) {
  return (
    <section className="flex flex-col gap-gutter-md">
      <div className="flex items-baseline justify-between gap-gutter-md">
        <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
          {title}
        </h2>
        <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
          {movies.length} {movies.length === 1 ? "title" : "titles"}
        </span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-gutter-lg items-stretch">
        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            onOpen={onOpen}
            onToggleFavorite={onToggleFavorite}
          />
        ))}
      </div>
    </section>
  );
}

export default function App() {
  const [movies, setMovies] = useState(INITIAL_MOVIES);
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [favoriteExtras, setFavoriteExtras] = useState([]);
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState("All");
  const [sort, setSort] = useState("featured");
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [activeMovieId, setActiveMovieId] = useState(null);
  const [activeMovieDetails, setActiveMovieDetails] = useState(null);
  const [playingTrailer, setPlayingTrailer] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const searchInputRef = useRef(null);
  const searchFormRef = useRef(null);
  const drawerCloseBtnRef = useRef(null);

  const spotlightMovie = movies[0];
  const allKnownMovies = useMemo(() => {
    const byId = new Map();
    movies.forEach((m) => byId.set(m.id, m));
    favoriteExtras.forEach((m) => byId.set(m.id, m));
    searchResults.forEach((m) => {
      if (!byId.has(m.id)) byId.set(m.id, m);
    });
    return Array.from(byId.values());
  }, [movies, favoriteExtras, searchResults]);

  const activeMovie = useMemo(() => {
    if (!activeMovieId) return null;
    return (
      activeMovieDetails ||
      allKnownMovies.find((m) => m.id === activeMovieId) ||
      null
    );
  }, [activeMovieId, activeMovieDetails, allKnownMovies]);

  const favoritesCount = useMemo(() => {
    const localFavs = movies.filter((m) => m.favorite).length;
    const extraFavs = favoriteExtras.filter((m) => m.favorite).length;
    return localFavs + extraFavs;
  }, [movies, favoriteExtras]);

  const searchOmdb = useCallback(async (searchTerm) => {
    const trimmed = searchTerm.trim();
    if (!trimmed) {
      setSearchResults([]);
      setHasSearched(false);
      setIsSearching(false);
      return;
    }
    setIsSearching(true);
    setHasSearched(true);
    try {
      const res = await fetch(
        `https://www.omdbapi.com/?s=${encodeURIComponent(trimmed)}&apikey=${OMDB_API_KEY}`
      );
      const data = await res.json();
      if (data.Response === "True" && Array.isArray(data.Search)) {
        const mapped = data.Search.map((item) => ({
          id: item.imdbID,
          imdbID: item.imdbID,
          title: item.Title,
          year: Number(item.Year) || item.Year,
          runtime: "",
          rating: "IMDb",
          genre: item.Type
            ? item.Type.charAt(0).toUpperCase() + item.Type.slice(1)
            : "Movie",
          image: item.Poster && item.Poster !== "N/A" ? item.Poster : FALLBACK_POSTER,
          director: "Loading...",
          cast: "Loading...",
          synopsis: "Loading movie details...",
          favorite: false,
          isOmdb: true,
        }));
        setSearchResults(mapped);
      } else {
        setSearchResults([]);
      }
    } catch (err) {
      console.error("OMDb search error:", err);
      setSearchResults([]);
    } finally {
      setIsSearching(false);
    }
  }, []);

  // Debounced live search when typing
  useEffect(() => {
    const trimmed = query.trim();
    if (!trimmed) {
      setSearchResults([]);
      setHasSearched(false);
      setIsSearching(false);
      return;
    }
    const timer = setTimeout(() => {
      searchOmdb(trimmed);
    }, 350);
    return () => clearTimeout(timer);
  }, [query, searchOmdb]);

  const filteredMovies = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list;
    if (favoritesOnly) {
      list = [
        ...movies.filter((m) => m.favorite),
        ...favoriteExtras.filter((m) => m.favorite),
      ];
    } else if (hasSearched && q) {
      const favIds = new Set([
        ...movies.filter((m) => m.favorite).map((m) => m.id),
        ...favoriteExtras.filter((m) => m.favorite).map((m) => m.id),
      ]);
      list = searchResults.map((m) => ({
        ...m,
        favorite: favIds.has(m.id),
      }));
    } else {
      list = movies;
    }

    if (!hasSearched || favoritesOnly) {
      list = list.filter((movie) => {
        if (genre !== "All" && movie.genre !== genre) return false;
        if (q) {
          const hay = `${movie.title} ${movie.genre} ${movie.director} ${movie.cast} ${movie.year}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });
    }

    if (sort === "rating") {
      list = [...list].sort(
        (a, b) => (Number(b.rating) || 0) - (Number(a.rating) || 0)
      );
    } else if (sort === "year") {
      list = [...list].sort(
        (a, b) => (Number(b.year) || 0) - (Number(a.year) || 0)
      );
    }
    return list;
  }, [movies, favoriteExtras, searchResults, hasSearched, query, genre, sort, favoritesOnly]);

  const suggestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    if (searchResults.length > 0) return searchResults.slice(0, 5);
    return movies
      .filter(
        (m) =>
          m.title.toLowerCase().includes(q) || m.genre.toLowerCase().includes(q)
      )
      .slice(0, 5);
  }, [movies, searchResults, query]);

  const isDefaultBrowse =
    genre === "All" && !query.trim() && !favoritesOnly && sort === "featured";

  const toggleFavorite = (id) => {
    const isLocal = movies.some((m) => m.id === id);
    if (isLocal) {
      setMovies((prev) =>
        prev.map((m) => (m.id === id ? { ...m, favorite: !m.favorite } : m))
      );
    } else {
      setFavoriteExtras((prev) => {
        const exists = prev.find((m) => m.id === id);
        if (exists) {
          return prev.filter((m) => m.id !== id);
        }
        const source =
          (activeMovieDetails && activeMovieDetails.id === id
            ? activeMovieDetails
            : null) || searchResults.find((m) => m.id === id);
        if (!source) return prev;
        return [...prev, { ...source, favorite: true }];
      });
    }
    setActiveMovieDetails((prev) =>
      prev && prev.id === id ? { ...prev, favorite: !prev.favorite } : prev
    );
  };

  const openDrawer = async (movieId, playTrailer = false) => {
    setActiveMovieId(movieId);
    setPlayingTrailer(playTrailer);
    const localMovie = allKnownMovies.find((m) => m.id === movieId);
    setActiveMovieDetails(localMovie || null);

    if (localMovie && localMovie.isOmdb) {
      try {
        const res = await fetch(
          `https://www.omdbapi.com/?i=${encodeURIComponent(movieId)}&apikey=${OMDB_API_KEY}`
        );
        const data = await res.json();
        if (data.Response === "True") {
          setActiveMovieDetails((prev) => ({
            ...(prev || localMovie),
            id: data.imdbID,
            imdbID: data.imdbID,
            title: data.Title || localMovie.title,
            year: data.Year || localMovie.year,
            runtime: data.Runtime && data.Runtime !== "N/A" ? data.Runtime : "",
            rating:
              data.imdbRating && data.imdbRating !== "N/A"
                ? data.imdbRating
                : localMovie.rating,
            genre:
              data.Genre && data.Genre !== "N/A"
                ? data.Genre.split(",")[0]
                : localMovie.genre,
            image:
              data.Poster && data.Poster !== "N/A"
                ? data.Poster
                : localMovie.image,
            director:
              data.Director && data.Director !== "N/A"
                ? data.Director
                : "Unknown",
            cast:
              data.Actors && data.Actors !== "N/A" ? data.Actors : "Unknown",
            synopsis:
              data.Plot && data.Plot !== "N/A"
                ? data.Plot
                : "No synopsis available.",
            favorite: localMovie.favorite,
            isOmdb: true,
          }));
        }
      } catch (err) {
        console.error("OMDb detail error:", err);
      }
    }
  };

  const closeDrawer = () => {
    setActiveMovieId(null);
    setActiveMovieDetails(null);
    setPlayingTrailer(false);
  };

  const resetAll = () => {
    setQuery("");
    setSearchResults([]);
    setHasSearched(false);
    setGenre("All");
    setSort("featured");
    setFavoritesOnly(false);
    setShowSuggestions(false);
  };

  useEffect(() => {
    if (activeMovieId && drawerCloseBtnRef.current) {
      drawerCloseBtnRef.current.focus();
    }
  }, [activeMovieId]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "/" && document.activeElement !== searchInputRef.current) {
        e.preventDefault();
        searchInputRef.current?.focus();
      } else if (e.key === "Escape" && activeMovieId) {
        closeDrawer();
      }
    };
    const handleClickOutside = (e) => {
      if (searchFormRef.current && !searchFormRef.current.contains(e.target)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("click", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("click", handleClickOutside);
    };
  }, [activeMovieId]);

  const sectionHeading = favoritesOnly
    ? "Your Favorites"
    : query.trim()
    ? `Search Results for “${query.trim()}”`
    : `${genre} Movies`;

  return (
    <div className="min-h-screen flex flex-col bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface font-body antialiased">
      {/* Sticky Top Navigation with Integrated Search */}
      <header className="sticky top-0 z-30 bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-b border-light-outline-variant dark:border-dark-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-page-margin py-gutter-md flex flex-wrap items-center justify-between gap-gutter-md">
          {/* Brand Mark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              resetAll();
            }}
            className="inline-flex items-center gap-gutter-sm shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary rounded-DEFAULT"
          >
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container">
              <span
                className="material-symbols-outlined text-title-lg"
                aria-hidden="true"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                movie
              </span>
            </span>
            <span className="font-headline text-headline-md tracking-tight">
              <span className="text-light-on-surface dark:text-dark-on-surface">
                Cine
              </span>
              <span className="text-light-secondary dark:text-dark-secondary">
                Fun
              </span>
            </span>
          </a>

          {/* Integrated Searchbar with Autocomplete Dropdown */}
          <div className="relative flex-1 min-w-[260px] max-w-xl order-3 lg:order-2 w-full lg:w-auto">
            <form
              ref={searchFormRef}
              role="search"
              onSubmit={(e) => {
                e.preventDefault();
                setShowSuggestions(false);
                searchOmdb(query);
              }}
              className="relative w-full"
            >
              <div className="flex items-center w-full rounded-full bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant focus-within:border-light-primary dark:focus-within:border-dark-primary px-gutter-md py-gutter-xs gap-gutter-sm transition-colors duration-state-change ease-state-change">
                <span
                  className="material-symbols-outlined text-light-on-surface-variant dark:text-dark-on-surface-variant text-title-md shrink-0"
                  aria-hidden="true"
                >
                  search
                </span>
                <input
                  ref={searchInputRef}
                  type="search"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setShowSuggestions(true);
                  }}
                  onFocus={() => {
                    if (query.trim()) setShowSuggestions(true);
                  }}
                  aria-label="Search movies, directors, or genres"
                  placeholder="Search movies, directors, or genres..."
                  role="combobox"
                  aria-expanded={showSuggestions && suggestions.length > 0}
                  aria-autocomplete="list"
                  aria-controls="search-suggestions-list"
                  autoComplete="off"
                  className="w-full bg-transparent border-0 focus:ring-0 text-body-md text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant dark:placeholder:text-dark-on-surface-variant py-gutter-xs"
                />
                {query && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => {
                      setQuery("");
                      setShowSuggestions(false);
                      searchInputRef.current?.focus();
                    }}
                    className="inline-flex items-center justify-center w-6 h-6 rounded-full text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high transition-colors duration-state-change ease-state-change"
                  >
                    <span
                      className="material-symbols-outlined text-body-md"
                      aria-hidden="true"
                    >
                      close
                    </span>
                  </button>
                )}
                <kbd className="hidden sm:inline-flex items-center justify-center px-gutter-sm py-gutter-xs rounded-sm bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  /
                </kbd>
                <button
                  type="submit"
                  aria-label="Submit search"
                  className="px-gutter-md py-gutter-xs rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container hover:bg-light-primary dark:hover:bg-dark-primary hover:text-light-on-primary dark:hover:text-dark-on-primary font-label text-label-md transition-colors duration-state-change ease-state-change shrink-0"
                >
                  <span>Search</span>
                </button>
              </div>

              {/* Live Autocomplete Dropdown */}
              {showSuggestions && suggestions.length > 0 && (
                <ul
                  id="search-suggestions-list"
                  role="listbox"
                  aria-label="Search suggestions"
                  className="absolute left-0 right-0 mt-gutter-sm z-40 rounded-md bg-light-surface-container-high dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant p-gutter-sm space-y-gutter-xs"
                >
                  {suggestions.map((movie) => (
                    <li
                      key={movie.id}
                      role="option"
                      aria-selected={false}
                      onClick={() => {
                        setQuery(movie.title);
                        setShowSuggestions(false);
                        openDrawer(movie.id, false);
                      }}
                      className="flex items-center justify-between px-gutter-md py-gutter-sm rounded-DEFAULT hover:bg-light-surface-bright dark:hover:bg-dark-surface-bright cursor-pointer text-body-md text-light-on-surface dark:text-dark-on-surface"
                    >
                      <span className="flex items-center gap-gutter-sm">
                        <span
                          className="material-symbols-outlined text-body-md text-light-primary dark:text-dark-primary"
                          aria-hidden="true"
                        >
                          movie
                        </span>
                        <span>{movie.title}</span>
                      </span>
                      <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                        {movie.genre} · {movie.year}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </form>
          </div>

          {/* Global Actions: Favorites & Profile */}
          <div className="flex items-center gap-gutter-sm order-2 lg:order-3 shrink-0">
            <button
              type="button"
              aria-pressed={favoritesOnly}
              onClick={() => setFavoritesOnly((prev) => !prev)}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container hover:bg-light-secondary dark:hover:bg-dark-secondary hover:text-light-on-secondary dark:hover:text-dark-on-secondary transition-colors duration-state-change ease-state-change"
            >
              <span
                className="material-symbols-outlined text-title-md"
                aria-hidden="true"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                bookmark
              </span>
              <span className="font-label text-label-lg">Favorites</span>
              <span className="inline-flex items-center justify-center min-w-6 h-5 px-gutter-xs rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface font-mono text-mono-sm tabular-nums">
                {favoritesCount}
              </span>
            </button>

            <button
              type="button"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-bright dark:hover:bg-dark-surface-bright transition-colors duration-state-change ease-state-change"
            >
              <span
                className="material-symbols-outlined text-title-md"
                aria-hidden="true"
              >
                person
              </span>
              <span className="font-label text-label-lg">Profile</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Discovery Workspace */}
      <main
        id="top"
        className="flex-1 max-w-7xl w-full mx-auto px-gutter-md sm:px-page-margin py-gutter-xl flex flex-col gap-section"
      >
        {/* Asymmetric Featured Movie Spotlight */}
        <section
          aria-label="Featured Movie Spotlight"
          className="rounded-lg bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 relative min-h-[260px] lg:min-h-[340px] bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest overflow-hidden">
              <img
                src={spotlightMovie.image}
                alt="Midnight Protocol neo-noir street scene"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-gutter-md left-gutter-md inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-lowest/90 dark:bg-dark-surface-container-lowest/90 border border-light-outline-variant dark:border-dark-outline-variant">
                <span
                  className="material-symbols-outlined text-body-md text-light-secondary dark:text-dark-secondary"
                  aria-hidden="true"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  local_fire_department
                </span>
                <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                  Featured Tonight
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 p-gutter-xl flex flex-col justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-md">
                <div className="flex flex-wrap items-center gap-gutter-sm">
                  <span className="px-gutter-md py-gutter-xs rounded-full bg-light-primary-container/20 dark:bg-dark-primary-container/25 text-light-primary dark:text-dark-primary font-label text-label-md">
                    Sci-Fi Thriller
                  </span>
                  <span className="inline-flex items-center gap-gutter-xs font-mono text-mono-sm text-light-secondary dark:text-dark-secondary tabular-nums">
                    <span
                      className="material-symbols-outlined text-body-md"
                      aria-hidden="true"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      star
                    </span>
                    <span>{spotlightMovie.rating.toFixed(1)}</span>
                  </span>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                    {spotlightMovie.year} · {spotlightMovie.runtime}
                  </span>
                </div>

                <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-surface dark:text-dark-on-surface text-balance">
                  {spotlightMovie.title}
                </h1>

                <p className="text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty max-w-prose">
                  {spotlightMovie.synopsis}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-gutter-md">
                <button
                  type="button"
                  onClick={() => openDrawer(spotlightMovie.id, true)}
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container hover:bg-light-primary dark:hover:bg-dark-primary hover:text-light-on-primary dark:hover:text-dark-on-primary transition-colors duration-state-change ease-state-change"
                >
                  <span
                    className="material-symbols-outlined text-title-md"
                    aria-hidden="true"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    play_arrow
                  </span>
                  <span className="font-label text-label-lg">Watch Trailer</span>
                </button>

                <button
                  type="button"
                  aria-pressed={spotlightMovie.favorite}
                  onClick={() => toggleFavorite(spotlightMovie.id)}
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-bright dark:hover:bg-dark-surface-bright transition-colors duration-state-change ease-state-change"
                >
                  <span
                    className={`material-symbols-outlined text-title-md ${
                      spotlightMovie.favorite ? "text-dark-secondary" : ""
                    }`}
                    aria-hidden="true"
                    style={{
                      fontVariationSettings: spotlightMovie.favorite
                        ? "'FILL' 1"
                        : "'FILL' 0",
                    }}
                  >
                    favorite
                  </span>
                  <span className="font-label text-label-lg">
                    {spotlightMovie.favorite
                      ? "Saved in Favorites"
                      : "Save to Favorites"}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Genre Tabs, Sort & Result Count */}
        <section
          aria-label="Filter and Sort Controls"
          className="flex flex-wrap items-center justify-between gap-gutter-md"
        >
          <div
            className="flex flex-wrap items-center gap-gutter-sm"
            role="tablist"
            aria-label="Movie Genres"
          >
            {GENRES.map((item) => {
              const isSelected = genre === item.value;
              return (
                <button
                  key={item.value}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setGenre(item.value)}
                  className={
                    isSelected
                      ? "inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container border border-light-primary-container dark:border-dark-primary-container transition-colors duration-state-change ease-state-change"
                      : "inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant border border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-state-change ease-state-change"
                  }
                >
                  <span className="font-label text-label-md">{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-gutter-md">
            <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
              {filteredMovies.length}{" "}
              {filteredMovies.length === 1 ? "movie" : "movies"}
            </span>
            <label htmlFor="sort-select" className="sr-only">
              Sort movies
            </label>
            <select
              id="sort-select"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="rounded-full bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-label-md font-label text-light-on-surface dark:text-dark-on-surface px-gutter-md py-gutter-sm focus:border-light-primary dark:focus:border-dark-primary focus:ring-0"
            >
              <option value="featured">Sort: Featured</option>
              <option value="rating">Sort: Top Rated</option>
              <option value="year">Sort: Newest First</option>
            </select>
          </div>
        </section>

        {/* Movie Catalog Container */}
        {isSearching ? (
          <section className="rounded-lg bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-xl text-center flex flex-col items-center gap-gutter-sm">
            <span className="material-symbols-outlined text-display-lg text-light-primary dark:text-dark-primary animate-pulse" aria-hidden="true">
              movie
            </span>
            <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
              Searching movies for “{query.trim()}”…
            </p>
          </section>
        ) : filteredMovies.length > 0 ? (
          <div className="flex flex-col gap-section">
            {isDefaultBrowse ? (
              <>
                <MovieSection
                  title="Action"
                  movies={filteredMovies.filter((m) => m.genre === "Action")}
                  onOpen={openDrawer}
                  onToggleFavorite={toggleFavorite}
                />
                <MovieSection
                  title="Comedy"
                  movies={filteredMovies.filter((m) => m.genre === "Comedy")}
                  onOpen={openDrawer}
                  onToggleFavorite={toggleFavorite}
                />
                <MovieSection
                  title="Horror & Sci-Fi"
                  movies={filteredMovies.filter(
                    (m) => m.genre === "Horror" || m.genre === "Sci-Fi"
                  )}
                  onOpen={openDrawer}
                  onToggleFavorite={toggleFavorite}
                />
              </>
            ) : (
              <MovieSection
                title={sectionHeading}
                movies={filteredMovies}
                onOpen={openDrawer}
                onToggleFavorite={toggleFavorite}
              />
            )}
          </div>
        ) : (
          <section className="rounded-lg bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-xl text-center flex flex-col items-center gap-gutter-md">
            <span
              className="material-symbols-outlined text-display-lg text-light-on-surface-variant dark:text-dark-on-surface-variant"
              aria-hidden="true"
            >
              movie_off
            </span>
            <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              No matching movies found
            </h2>
            <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-md">
              {favoritesOnly
                ? "No saved favorites match your current filter. Click the heart on any movie card to add it."
                : `No movies matched "${query || genre}". Try another title or reset your filters.`}
            </p>
            <button
              type="button"
              onClick={resetAll}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container hover:bg-light-primary dark:hover:bg-dark-primary hover:text-light-on-primary dark:hover:text-dark-on-primary font-label text-label-lg transition-colors duration-state-change ease-state-change"
            >
              <span>Reset search &amp; filters</span>
            </button>
          </section>
        )}
      </main>

      {/* Slide-Over Movie Detail Drawer */}
      {activeMovie && (
        <>
          <div
            onClick={closeDrawer}
            className="fixed inset-0 z-40 bg-dark-surface-container-lowest/75 transition-opacity duration-surface-enter ease-surface-enter"
          />
          <aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="drawer-movie-title"
            className="fixed inset-y-0 right-0 z-50 w-full max-w-md bg-light-surface-container-high dark:bg-dark-surface-container-high border-l border-light-outline-variant dark:border-dark-outline-variant flex flex-col overflow-y-auto"
          >
            <header className="flex items-center justify-between px-gutter-lg py-gutter-md border-b border-light-outline-variant dark:border-dark-outline-variant sticky top-0 bg-light-surface-container-high dark:bg-dark-surface-container-high z-10">
              <span className="font-label text-label-md text-light-primary dark:text-dark-primary">
                Movie Details
              </span>
              <button
                ref={drawerCloseBtnRef}
                type="button"
                aria-label="Close movie details"
                onClick={closeDrawer}
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-bright dark:hover:bg-dark-surface-bright transition-colors duration-state-change ease-state-change"
              >
                <span
                  className="material-symbols-outlined text-title-md"
                  aria-hidden="true"
                >
                  close
                </span>
              </button>
            </header>

            <div className="p-gutter-lg flex flex-col gap-gutter-lg flex-1">
              {/* Media / Trailer Preview Area */}
              <div className="relative aspect-video w-full rounded-md overflow-hidden bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant">
                <img
                  src={activeMovie.image}
                  alt={`${activeMovie.title} still`}
                  className="w-full h-full object-cover"
                />
                {playingTrailer && (
                  <div className="absolute inset-0 bg-dark-surface-container-lowest/90 flex flex-col items-center justify-center gap-gutter-sm p-gutter-md text-center">
                    <span
                      className="material-symbols-outlined text-display-lg text-dark-primary"
                      aria-hidden="true"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      smart_display
                    </span>
                    <p className="font-title text-title-md text-dark-on-surface">
                      Playing Official Trailer — {activeMovie.title}
                    </p>
                    <button
                      type="button"
                      onClick={() => setPlayingTrailer(false)}
                      className="px-gutter-md py-gutter-xs rounded-full bg-dark-surface-container-high text-dark-on-surface border border-dark-outline-variant font-label text-label-md hover:bg-dark-surface-bright"
                    >
                      Back to Still
                    </button>
                  </div>
                )}
              </div>

              <div className="flex flex-col gap-gutter-sm">
                <div className="flex flex-wrap items-center gap-gutter-sm">
                  <span className="px-gutter-md py-gutter-xs rounded-full bg-light-primary-container/20 dark:bg-dark-primary-container/25 text-light-primary dark:text-dark-primary font-label text-label-md">
                    {activeMovie.genre}
                  </span>
                  <span className="inline-flex items-center gap-gutter-xs font-mono text-mono-sm text-light-secondary dark:text-dark-secondary tabular-nums">
                    <span
                      className="material-symbols-outlined text-body-md"
                      aria-hidden="true"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      star
                    </span>
                    <span>
                      {typeof activeMovie.rating === "number"
                        ? activeMovie.rating.toFixed(1)
                        : activeMovie.rating || "—"}
                    </span>
                  </span>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                    {activeMovie.year}
                    {activeMovie.runtime ? ` · ${activeMovie.runtime}` : ""}
                  </span>
                </div>

                <h2
                  id="drawer-movie-title"
                  className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface"
                >
                  {activeMovie.title}
                </h2>

                <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                  {activeMovie.synopsis}
                </p>
              </div>

              <div className="rounded-md bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between gap-gutter-md">
                  <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Director
                  </span>
                  <span className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
                    {activeMovie.director}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-gutter-md">
                  <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Starring
                  </span>
                  <span className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface text-right">
                    {activeMovie.cast}
                  </span>
                </div>
              </div>

              <div className="mt-auto pt-gutter-md flex flex-col sm:flex-row gap-gutter-sm">
                <button
                  type="button"
                  onClick={() => setPlayingTrailer(true)}
                  className="flex-1 inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container hover:bg-light-primary dark:hover:bg-dark-primary hover:text-light-on-primary dark:hover:text-dark-on-primary font-label text-label-lg transition-colors duration-state-change ease-state-change"
                >
                  <span
                    className="material-symbols-outlined text-title-md"
                    aria-hidden="true"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    play_arrow
                  </span>
                  <span>Watch Trailer</span>
                </button>

                <button
                  type="button"
                  onClick={() => toggleFavorite(activeMovie.id)}
                  className="flex-1 inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-bright dark:hover:bg-dark-surface-bright font-label text-label-lg transition-colors duration-state-change ease-state-change"
                >
                  <span
                    className={`material-symbols-outlined text-title-md ${
                      activeMovie.favorite ? "text-dark-secondary" : ""
                    }`}
                    aria-hidden="true"
                    style={{
                      fontVariationSettings: activeMovie.favorite
                        ? "'FILL' 1"
                        : "'FILL' 0",
                    }}
                  >
                    favorite
                  </span>
                  <span>
                    {activeMovie.favorite
                      ? "Saved in Favorites"
                      : "Save to Favorites"}
                  </span>
                </button>
              </div>
            </div>
          </aside>
        </>
      )}
    </div>
  );
}
