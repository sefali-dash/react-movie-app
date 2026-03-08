import React from "react";
import GenresList from "../constant/GenresList";
import MovieCard from "./MovieCard";

const MovieList = ({ genreId }) => {
  const filteredMovies = GenresList.movie_with_genre_id.filter(
    (item) => item.genre_id === genreId,
  );
  return (
    <div className="flex flex-wrap gap-8">
      {filteredMovies.map((item, index) => (
        <MovieCard item={item} />
      ))}
    </div>
  );
};

export default MovieList;
