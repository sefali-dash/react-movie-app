import React from "react";
const IMAGE_BASE_URL = "https://jsonfakery.com/movies/paginated";
const MovieCard = ({ item }) => {
  return (
    <div>
      <img
        src={item.image_url}
        alt=""
        className="w-[110px] md:w-[200px] round-lg hover:border-[3px] border-gray-400 hover:scale-110
        transition-all duration-150 ease-in cursor:pointer"
      />
    </div>
  );
};

export default MovieCard;
