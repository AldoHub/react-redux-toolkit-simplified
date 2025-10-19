import './App.css'
import { MoviesList } from './components/MoviesList.jsx'
import { MovieInput } from './components/MovieInput.jsx'

function App() {
  
  return (
    <>
      <div>
        <h1>Movies App</h1>

        <MovieInput></MovieInput>
        <MoviesList></MoviesList>

      </div>
    </>
  )
}

export default App
