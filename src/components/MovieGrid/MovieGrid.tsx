import type { Movie } from '../../types/movie';
import styles from './MovieGrid.module.css';

interface MovieGridProps {
  movies: Movie[];
  onSelect: (movie: Movie) => void;
}

export default function MovieGrid({ movies, onSelect }: MovieGridProps) {
  return (
    <ul className={styles.grid}>
      {movies.map((movie) => (
        <li key={movie.id}>
          <button
            className={styles.card}
            type="button"
            onClick={() => onSelect(movie)}
          >
            {/* TMDB has no poster for some movies */}
            {movie.poster_path ? (
              <img
                className={styles.image}
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt=""
                loading="lazy"
              />
            ) : (
              <span className={styles.noImage}>No poster</span>
            )}
            <span className={styles.title}>{movie.title}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}
