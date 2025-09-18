import React from "react";
import MovieList from "../components/MovieList";
import SearchBar from "../components/SearchBar";
import { Container } from "react-bootstrap";

const Home = () => {
    return (
        <>
            <div className="welcome-section py-5">
                <Container>
                    <h2 className="mb-3">Welcome to our movie app</h2>
                    <p className="mb-4">
                        Millions of movies, TV shows and people to discover. Explore now.
                    </p>
                    <SearchBar />
                </Container>
            </div>

            <Container className="my-4">
                <MovieList />
            </Container>
        </>
    );
};

export default Home;
