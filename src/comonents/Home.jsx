import { useEffect, useState } from "react";
import { Link } from "react-router";
import { getPopularMovies, IMAGE_URL } from "../API/api";

export default function Home() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPopularMovies()
      .then((data) => setMovies(data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="p-4">Loading...</p>;

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4">
      {movies.map((movie) => (
        <Link
          key={movie.id}
          to={`/Movie/${movie.id}`}
          className="block rounded overflow-hidden bg-gray-100 dark:bg-gray-800 hover:scale-105 transition"
        >
          <img src={IMAGE_URL + movie.poster_path} alt={movie.title} />
          <h3 className="p-2 font-bold">{movie.title}</h3>
        </Link>
      ))}
    </div>
  );
}