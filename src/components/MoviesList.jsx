import React from "react";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { removeMovie } from "../movieSlice";

export const MoviesList = () => {
  const movies = useSelector((state) => state.movies.movies);
  const dispatch = useDispatch();
  
  const handleRemoveMovie = (id) => {
    dispatch(removeMovie(id));
  };


  return (
    <div>
      <h1>Movies</h1>
       {/* No movies added yet */}
        {movies.length === 0 &&
          <p>No movies added yet</p>
        }
     
        {/* list of movies */}
        {movies.length !== 0 &&
          movies.map((movie) => (
            <div key={movie.id}>
              <h2>{movie.title}</h2>
              <button onClick={() => handleRemoveMovie(movie.id)}>Remove</button>
            </div>
          ))}
     
    </div>
  );
};