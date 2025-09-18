import React from "react";
import { Card, Button } from "react-bootstrap";
import { FaHeart } from "react-icons/fa";
import { Link } from "react-router-dom";

const getRatingColor = (value) => {
	if (value >= 70) return "green";
	if (value >= 50) return "gold";
	return "red";
};

const MovieCard = ({ movie, addToWatchlist, watchlist }) => {
	const imageUrl = movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : "https://via.placeholder.com/500x750";

	const rating = Math.round(movie.vote_average * 10);
	const isInWatchlist = watchlist.some((m) => m.id === movie.id);

	return (
		<Card className="movie-card h-100 position-relative border-0">
			<Link to={`/movie/${movie.id}`} className="card-img-link">
				<div className="card-img-container">
					<Card.Img variant="top" src={imageUrl} />
				</div>
			</Link>

			<div
				className="rating-circle"
				style={{ borderColor: getRatingColor(rating) }}
			>
				{rating}%
			</div>

			<Card.Body className="d-flex flex-column">
				<Link to={`/movie/${movie.id}`} className="text-decoration-none text-dark">
					<Card.Title className="movie-title text-truncate" title={movie.title}>
						{movie.title}
					</Card.Title>
				</Link>

				<div className="d-flex justify-content-between align-items-center mt-auto">
					<small className="release-date">
						{new Date(movie.release_date).toDateString()}
					</small>

					<Button
						variant="link"
						className="p-0 watchlist-btn"
						onClick={(e) => {
							e.preventDefault();
							e.stopPropagation();
							addToWatchlist(movie);
						}}
					>
						<FaHeart
							className={isInWatchlist ? "gold-heart" : "outline-heart"}
						/>
					</Button>
				</div>
			</Card.Body>
		</Card>
	);
};

export default MovieCard;