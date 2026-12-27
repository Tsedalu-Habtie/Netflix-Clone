import style from "./MovieCard.module.css";
import { FaCirclePlay, FaCirclePlus } from "react-icons/fa6";
import { GoCheckCircleFill } from "react-icons/go";
import { IoIosArrowDropdownCircle } from "react-icons/io";
// image base url
const IMAGE_BASE = "https://image.tmdb.org/t/p/w500";

const GENRES = {
  12: "Adventure", 14: "Fantasy", 16: "Animation", 18: "Drama", 27: "Horror",
  28: "Action", 35: "Comedy", 36: "History", 37: "Western", 53: "Thriller",
  80: "Crime", 99: "Documentary", 878: "Science Fiction", 9648: "Mystery",
  10402: "Music", 10749: "Romance", 10751: "Family", 10752: "War",
  10759: "Action & Adventure", 10762: "Kids", 10763: "News", 10764: "Reality",
  10765: "Sci-Fi & Fantasy", 10766: "Soap", 10767: "Talk",
  10768: "War & Politics", 10770: "TV Movie",
};

function MovieCard({ movie }) {
  const geners = (movie?.genre_ids || [])
    .map((id) => GENRES[id])
    .filter(Boolean)
    .slice(0, 3);
  // TV results have first_air_date, movies have release_date
  const type = movie?.first_air_date ? "TV Show" : "Movie";
  const released = movie?.first_air_date || movie?.release_date;
  return (
    <div className={style.cardWrapper}>
      {/* Poster image */}
      <img
        className={style.poster}
        src={`${IMAGE_BASE}${movie?.poster_path}`}
        alt="poster image"
      />

      {/* hover card className */}
      <div className={style.hoverCard}>
        {/* image */}
        <img
          className={style.hoverImage}
          src={`${IMAGE_BASE}${movie?.poster_path}`}
          alt=" poster image hover"
        />
        {/* Button row */}
        <div className={style.buttonRow}>
          <FaCirclePlay
            className={style.circleButton}
            color="white"
            size={40}
          />
          <FaCirclePlus
            className={style.circleButton}
            color="white"
            size={40}
          />
          <GoCheckCircleFill
            className={style.circleButton}
            color="white"
            size={40}
          />
          <IoIosArrowDropdownCircle
            className={style.circleButtonSmall}
            color="white"
            size={40}
          />
        </div>

        {/* Metadata row */}
        <div className={style.metaRow}>
          <span className={style.tag}>{type}</span>
          {released && <span className={style.tag}>{released.slice(0, 4)}</span>}
          {movie?.vote_average > 0 && (
            <span className={style.tag}>★ {movie.vote_average.toFixed(1)}</span>
          )}
        </div>

        {/* geners */}
        <div className={style.geners}>
          {geners.map((g, index) => {
            return (
              <span key={index}>
                {g}
                {index < geners.length - 1 && (
                  <span className={style.dot}> • </span>
                )}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default MovieCard;
