import { useState, useEffect } from 'react'
import './index.css'
import Search from "./Components/Search.jsx";
import MovieCard from "./Components/MovieCard.jsx"
import {useDebounce} from 'react-use'
import {updateSearch} from "./appwrite.js";

const API_BASE_URL = 'https://api.themoviedb.org/3';
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const API_OPTIONS = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: `Bearer ${API_KEY}`
  },
};

function App() {
  const [search, setSearch] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [movieList, setMovieList] = useState([]);
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const[debounce, setDebounce] = useState('');

  useDebounce(()=> setDebounce(search), 500, [search]);

  const fetchMovies = async (query = '') => {
    setLoading(true);
    setErrorMessage('');
    try {
      const endpoint= query? `${API_BASE_URL}/search/movie?query=${encodeURIComponent(query)}`
            : `${API_BASE_URL}/discover/movie?sort_by=popularity.desc`;
      const response = await fetch(endpoint, API_OPTIONS);
      console.log(response);
      if (!response.ok) {
        throw new Error('failed to load');
      }
      const data = await response.json();
      const results = data.results || [];
      if (results.length === 0) {
        setErrorMessage("Sorry couldn't find the movie you wanted😭");
        setMovieList([]);
        return;
      }
      setMovieList(data.results|| []);

      if(query && data.results.length >0){
          await updateSearch(query, data.results);
      }
    } catch (error) {
      console.error(`Error in fetching the movie: ${error}`);
      setErrorMessage("Sorry couldn't find the movie you wanted😭");
      setMovieList([]);
    } finally {
      setLoading(false);
    }
  };


  const fetchTrendingMovies = async () => {
      try{
          const trending = await TrendingMovies();
          setTrendingMovies(movies);
      }
      catch(error){
          console.error("error in fetching", error);
      }
  }
    useEffect(() => {
        fetchMovies(debounce);
    }, [debounce]);
  useEffect(()=>{
      fetchTrendingMovies() }, []
 );

  return (
    <main>
      <div className="pattern" />
      <div className="wrapper">
        <header className="header img">
          <img src="./hero.png" alt="Hero Banner" />
          <h1>
            Find <span className="text-gradient">Movies</span> You'll Enjoy Without The Hassle
          </h1>
          <Search search={search} setSearch={setSearch} />
          <h2 className="text-white text-center">{search}</h2>
        </header>

          {trendingMovies.length > 0 && (
          <section className = 'trending'>
              <h2>Trending Movies</h2>
              <ul>
                  {trendingMovies.map((movie, index)=>(
                      <li key={movie.$id}>
                            <p>{index +1}</p>
                          <img src = '{movie.poster_url' alt={movie.title}/>
                      </li>
                  ))}
              </ul>
          </section>)

      }
        <section className="all-movies">
          <h2>All Movies</h2>
          {loading ? (<p className = "text-white">Loading...</p>
          ) : errorMessage ? (
            <p className="text-red-500">{errorMessage}</p>
          ) : (
            <ul>
              {movieList.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
}

export default App;