import React from "react";
import { Row, Col } from "react-bootstrap";
import MovieCard from "./MovieCard";

const Recommendations = ({ recommendations, watchlist, addToWatchlist }) => {
    if (!recommendations || !recommendations.results || recommendations.results.length === 0) {
        return null;
    }

    return (
        <div className="mt-5">
        <h3>Recommendations</h3>
        <Row>
            {recommendations.results.slice(0, 6).map(movie => (
            <Col key={movie.id} xs={6} md={4} lg={2} className="mb-4">
                <MovieCard 
                movie={movie} 
                addToWatchlist={addToWatchlist} 
                watchlist={watchlist}
                />
            </Col>
            ))}
        </Row>
        </div>
    );
};

export default Recommendations;