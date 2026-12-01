import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { getMovieDetails, IMAGE_URL } from "../API/api";

export default function Movie() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    getMovieDetails(id).then((data) => setMovie(data));
  }, [id]);

  if (!movie) return <p className="p-4">Loading...</p>;

  return (
    <div className="flex flex-col md:flex-row gap-6 p-4">
      <img src={IMAGE_URL + movie.poster_path} alt={movie.title} className="w-64 rounded" />
      <div>
        <h1 className="text-3xl font-bold">{movie.title}</h1>
        <p className="mt-2">⭐ {movie.vote_average.toFixed(1)} · {movie.release_date}</p>
        <p className="mt-2">{movie.genres.map((g) => g.name).join(" · ")}</p>
        <p className="mt-4">{movie.overview}</p>
      </div>
    </div>
  );
}