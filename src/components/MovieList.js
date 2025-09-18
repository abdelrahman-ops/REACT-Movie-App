import React, { useEffect, useState } from "react";
import { Row, Col, Spinner } from "react-bootstrap";
import MovieCard from "./MovieCard";
import { fetchPopularMovies } from "../Api";
import PaginationComponent from "./PaginationComponent";

const MovieList = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [watchlist, setWatchlist] = useState([]);

  const loadMovies = async () => {
    setLoading(true);
    const data = await fetchPopularMovies(page);
    setMovies(data.results);
    setTotalPages(data.total_pages);
    setLoading(false);
  };

  useEffect(() => {
    loadMovies();
  }, [page]);

  const addToWatchlist = (movie) => {
    setWatchlist((prev) => [...prev, movie]);
  };

  if (loading) return <Spinner animation="border" />;

  return (
    <>
      <h3 className="my-3">Popular Movies</h3>
      <Row>
        {movies.map((movie) => (
          <Col key={movie.id} xs={6} md={3} lg={2} className="mb-4">
            <MovieCard movie={movie} addToWatchlist={addToWatchlist} watchlist={watchlist}/>
          </Col>
        ))}
      </Row>
      <PaginationComponent page={page} setPage={setPage} totalPages={totalPages} />
    </>
  );
};

export default MovieList;
