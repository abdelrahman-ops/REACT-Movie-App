import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Container, Row, Col, Spinner, Badge,  } from "react-bootstrap";
import {  FaStar, FaArrowLeft, FaLink } from "react-icons/fa";
import { fetchMovieDetails } from "../Api";
import Recommendations from "../components/Recommendations";


const MovieDetail = () => {
    const { id } = useParams();
    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isInWatchlist, setIsInWatchlist] = useState(false);
    const [watchlist, setWatchlist] = useState([]);

    useEffect(() => {
        const loadMovieDetails = async () => {
            setLoading(true);
            try {
                const data = await fetchMovieDetails(id);
                setMovie(data);
                console.log(data);
                
                const watchlist = JSON.parse(localStorage.getItem('watchlist') || '[]');
                setIsInWatchlist(watchlist.some(item => item.id === data.id));
            } catch (error) {
                console.error("Error fetching movie details:", error);
            } finally {
                setLoading(false);
            }
        };

        loadMovieDetails();
    }, [id]);

    const toggleWatchlist = () => {
        let updatedWatchlist;
        
        if (isInWatchlist) {
            // Remove from watchlist
            updatedWatchlist = watchlist.filter(item => item.id !== movie.id);
        } else {
            // Add to watchlist
            updatedWatchlist = [...watchlist, movie];
        }
        
        localStorage.setItem('watchlist', JSON.stringify(updatedWatchlist));
        setWatchlist(updatedWatchlist);
        setIsInWatchlist(!isInWatchlist);
    };


    const renderRatingStars = (rating) => {
        const starRating = rating / 2;
        const fullStars = Math.floor(starRating);
        const halfStar = starRating % 1 >= 0.5;
        const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);
        
        return (
        <div className="d-flex align-items-center">
            {[...Array(fullStars)].map((_, i) => (
                <FaStar key={i} className="text-warning me-1" />
            ))}
                {halfStar && <FaStar className="text-warning me-1" style={{opacity: 0.5}} />}
            {[...Array(emptyStars)].map((_, i) => (
                <FaStar key={i} className="text-secondary me-1" />
            ))}
            <span className="ms-2">({rating}/10)</span>
        </div>
        );
    };

    if (loading) return (
        <div className="d-flex justify-content-center align-items-center" style={{height: "50vh"}}>
        <Spinner animation="border" variant="primary" />
        </div>
    );
    
    if (!movie) return (
        <Container className="my-5 text-center">
        <h2>Movie not found</h2>
        <Link to="/" className="btn btn-primary mt-3">
            <FaArrowLeft className="me-2" />
            Back to Home
        </Link>
        </Container>
    );

    const imageUrl = movie.poster_path 
        ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` 
        : "https://via.placeholder.com/500x750";

    return (
        <Container className="my-5">
        <Link to="/" className="btn btn-outline-primary mb-4">
            <FaArrowLeft className="me-2" />
            Back to Movies
        </Link>
        
        <Row>
            <Col md={4}>
                <div className="position-relative">
                    <img 
                        src={imageUrl} 
                        alt={movie.title}
                        className="img-fluid rounded shadow"
                    />
                </div>
            </Col>
            
            <Col md={8}>
                <h1 className="m-0">{movie.title}</h1>
                <Badge className="bg-white text-black" >
                    {new Date(movie.release_date).toLocaleDateString()}
                </Badge>
                <div className="my-3">
                    {renderRatingStars(movie.vote_average)}
                </div>
                <p className="lead">{movie.overview}</p>

                {movie.genres && movie.genres.length > 0 && (
                    <div className="mb-4">
                        <h5>Genres</h5>
                        <div>
                            {movie.genres.map(genre => (
                            <Badge key={genre.id} bg="warning" className="me-2 mb-2">
                                <span className="text-black">{genre.name}</span>
                            </Badge>
                            ))}
                        </div>
                    </div>
                )}
            
                <div className="mb-4">
                    <Row>
                        <Col sm={6}>
                            {movie.runtime && <p><strong>Duration:</strong> {movie.runtime} minutes</p>}
                        </Col>
                        <Col sm={6}>
                            <p><strong>Languages:</strong> {movie.original_language.toUpperCase()}</p>
                        </Col>
                    </Row>
                </div>
            
            {movie.production_companies && movie.production_companies.length > 0 && (
                <div className="mb-4">
                    <div className="d-flex flex-wrap gap-3">
                        {movie.production_companies.map(company => (
                            company.logo_path && (
                                <div key={company.id} className="text-center">
                                    <img 
                                        src={`https://image.tmdb.org/t/p/w200${company.logo_path}`}
                                        alt={company.name}
                                        className="img-fluid mb-1"
                                        style={{ maxHeight: "25px", objectFit: "contain" }}
                                    />
                                </div>
                            )
                        ))}
                    </div>
                </div>
            )}
            
            {movie.homepage && (
                <div className="mb-4">
                    <a 
                        href={movie.homepage} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="d-inline-flex align-items-center text-decoration-none border border-warning rounded-pill px-4 py-1"
                        style={{ color: 'inherit' }}
                    >
                        Website 
                        <FaLink  className="mx-2 text-warning" />
                    </a>
                </div>
            )}
            </Col>
        </Row>

        <Recommendations 
            recommendations={movie.recommendations} 
            watchlist={watchlist}
            addToWatchlist={toggleWatchlist}
        />
        </Container>
    );
};

export default MovieDetail;