import "./App.css";
import { useState, useEffect } from "react";
import reactLogo from "./assets/react.svg";
import Search from "./components/Search";
import Spinner from "./components/Spinner";
import MovieCard from "./components/movieCard";

const API_BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = import.meta.env.VITE_API_KEY;
const API_OPTIONS = {
    method: "GET",
    headers: {
        accept: "application/json",
        Authorization: `Bearer ${API_KEY}`,
    },
};

function App() {
    const [searchTerm, setSearchTerm] = useState("");
    const [errorMessage, setErrorMessage] = useState("");
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(false);

    const fetchMovies = async () => {
        setLoading(true);
        setErrorMessage("");
        try {
            const endpoint = `${API_BASE_URL}/discover/movie?sort_by=popularity.desc`;
            const response = await fetch(endpoint, API_OPTIONS);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            console.log(data);
            if (data.Response === "False") {
                setErrorMessage(
                    data.Error || "An error occurred while fetching movies."
                );
                setMovies([]);
                return;
            }
            setMovies(data.results);
        } catch (error) {
            console.error(`Error fetching movies:
                ${error}`);
            setErrorMessage("Failed to fetch movies. Please try again later.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMovies();
    }, []);

    return (
        <>
            <main>
                <div className="pattern" />
                <div className="wrapper">
                    <header>
                        <img src="/hero-img.png" alt="" />
                        <h1>
                            Find <span className="text-gradient">Movies</span>
                            You'll Love
                        </h1>
                        <Search
                            searchTerm={searchTerm}
                            setSearchTerm={setSearchTerm}
                        />
                    </header>
                    <section className="movie-list">
                        <h2 className="mt-10">All Movies</h2>
                        {loading ? (
                            <p className="text-white">
                                <Spinner />
                            </p>
                        ) : errorMessage ? (
                            <p className="text-white">{errorMessage}</p>
                        ) : (
                            <ul>
                                {movies.map((movies) => (
                                    <MovieCard
                                        key={movies.id}
                                        movies={movies}
                                    />
                                ))}
                            </ul>
                        )}
                    </section>
                    <h1 className="text-white">{searchTerm}</h1>
                </div>
            </main>
        </>
    );
}

export default App;
