import React from 'react';

const MovieCard = ({ movie, onSave, onClickPoster }) => {
  return (
    <div className="movie-card">
      <img
        src={movie.Poster}
        alt={movie.Title}
        onClick={() => onClickPoster(movie.imdbID)}
        style={{ cursor: 'pointer' }}
      />
      <h3>{movie.Title}</h3>
      <p>{movie.Year}</p>
      <button onClick={() => onSave(movie)}>Save to Favorites</button>
    </div>
  );
};

export default MovieCard;
