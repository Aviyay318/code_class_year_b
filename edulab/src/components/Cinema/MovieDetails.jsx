import {useNavigate, useParams} from "react-router-dom";
import {useEffect, useState} from "react";
import axios from "axios";
import MovieCard from "./MovieCard.jsx";
import ScreeningCard from "./ScreeningCard.jsx";
import "./MovieDetails.css"
function MovieDetails(){
const {movieId} = useParams();

const [movie,setMovie] = useState(null);
const [screenings, setScreenings] = useState([]);
const [selectedScreening, setSelectedScreening] = useState(null);

const navigate = useNavigate()

useEffect(()=>{
    axios.get(`http://localhost:8080/cinema/movies/${movieId}`)
        .then((response) => {
            if (response.data!==null){
                setMovie(response.data);
                return axios.get(`http://localhost:8080/cinema/movies/${movieId}/screening`)
                    .then((response) => {
                        if (response.data!==null){
                            setScreenings(response.data);
                        }
                    })
            }
        })
},[movieId])


return(
    <div className={"movie-details"}>
     <button onClick={()=>navigate("/cinema")}>back to movies</button>
        {movie!==null&&<MovieCard movie={movie}/>}
      <h2>screenings:</h2>
        {
            screenings.map((screening,index) =>{
                return(
                    <ScreeningCard key={index} screening={screening} onSelect={setSelectedScreening} />
                )
            })
        }

        {selectedScreening!==null&&<p> good {selectedScreening}</p>}
    </div>
)



}export default MovieDetails;