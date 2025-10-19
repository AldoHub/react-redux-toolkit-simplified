import React from "react";
import { addMovie } from "../movieSlice";
import { useDispatch } from "react-redux";

export const MovieInput = () => {
  const dispatch = useDispatch();

  const handleAddMovie = (e => {
    e.preventDefault()
  

    const newMovie = {
      title: e.target.title.value,
      year: e.target.year.value,
    } 
    
    if(newMovie) {
      dispatch(addMovie(newMovie));
      e.target.title.value = '';
      e.target.year.value = '';
    }
  
  });

  return (
    <div>
        <form onSubmit={(e) => handleAddMovie(e)}>
            <input type="text" name='title' placeholder="Movie title" />
            <input type="number" name="year" placeholder="Movie year"  />
            <button type="submit" >Add</button>
        </form>
    </div>
  );
};