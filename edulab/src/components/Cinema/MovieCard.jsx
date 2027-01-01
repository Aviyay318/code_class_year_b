import "./Cinema.css"
import {useNavigate} from "react-router-dom";

function MovieCard({movie}) {

    const BASE_IMG_PATH = "/images"
    const navigate = useNavigate();

    return(
        <div>
            <div className={"movie-card"}>
                <img src={BASE_IMG_PATH + movie.imageUrl}
                alt={movie.name}/>
            </div>

            <div className={"movie-info"}>
                <h2>{movie.name}</h2>
                <p>{movie.description}</p>
                <p>{movie.genreName}</p>
                <p>{movie.durationMinutes}</p>
                <button onClick={()=>navigate(`/cinema/movies/${movie.id}`)}>screening</button>
            </div>
        </div>
    )




}export default MovieCard;