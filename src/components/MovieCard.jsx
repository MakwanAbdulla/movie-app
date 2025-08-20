import React from "react";

const MovieCard = ({ movies }) => {
    return (
        <span key={movies.id} className="text-white">
            {movies.title}
        </span>
    );
};

export default MovieCard;
