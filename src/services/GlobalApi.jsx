import axios from "axios";

const movieBaseUrl="https://jsonfakery.com/movies/paginated"
const movieByGenreBaseUrl="https://jsonfakery.com/movies/paginated"
//https://api.themoviedb.org/3/trending/all/day?api_key=2ec0d66f5bdf1dd12eefa0723f1479cf
const getTrendingVideos=axios.get(movieBaseUrl);
const getMovieByGenreId =(id) =>
    axios.get(movieByGenreBaseUrl+"&with_genres="+id)


export default {getTrendingVideos,getMovieByGenreId}