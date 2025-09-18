import axios from "axios";

const API_KEY = "dd70958a589ca125ef7e5fe02c9f733c";
const BASE_URL = "https://api.themoviedb.org/3";

export const fetchPopularMovies = async (page = 1) => {
    const response = await axios.get(`${BASE_URL}/movie/popular`, {
            params: {
            api_key: API_KEY,
            page,
        },
    });
    return response.data;
};


export const fetchMovieDetails = async (id) => {
    const response = await axios.get(`${BASE_URL}/movie/${id}`, {
        params: {
            api_key: API_KEY,
            append_to_response: "recommendations,credits"
        },
    });
    return response.data;
};