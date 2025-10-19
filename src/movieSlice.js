import { createSlice } from '@reduxjs/toolkit';

const moviesSlice = createSlice({
  name: 'movies',
  initialState: {
    movies: [{
      id: 1,
      title: 'The Shawshank Redemption',
      year: 1994,
    }, {
      id: 2,
      title: 'The Godfather',
      year: 1972,
    }, {
      id: 3,
      title: 'The Godfather: Part II',
      year: 1974,   
    },{
      id: 4,
      title: 'The Dark Knight',
      year: 2008,
    
    }],
  },
  reducers: {
    addMovie: (state, action) => {
      const newMovie = {
        id: state.movies.length + 1,
        title: action.payload.title,
        year: action.payload.year,
      }

      state.movies.push(newMovie);
    },
    removeMovie: (state, action) => {
      state.movies = state.movies.filter((movie) => movie.id !== action.payload);
    },
  },
});


export const { addMovie, removeMovie } = moviesSlice.actions;
export default moviesSlice.reducer;