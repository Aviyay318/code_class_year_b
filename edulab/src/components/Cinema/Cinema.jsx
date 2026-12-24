import {useEffect, useState} from "react";
import axios from "axios";
import MovieCard from "./MovieCard.jsx";
import "./Cinema.css"

function Cinema() {

const[movies,setMovies]=useState([]);
const [genres,setGenres]=useState([]);
const [selectedGenre,setSelectedGenre]=useState("all");

useEffect(()=>{
   axios.get("http://localhost:8080/cinema/get-all-movies")
       .then((response) => {
       if (response.data!==null){
           setMovies(response.data);
       }
   })
axios.get("http://localhost:8080/cinema/get-all-genres").then((response) => {
    if (response.data!==null){
        setGenres(response.data);
    }
})

},[])


    const filterMovies = movies.filter((movie)=>{
        if (selectedGenre==="all"){
            return true
        }else if(Number(selectedGenre)===movie.genreId){
            return true
        }
        return false
    })

    return(
        <div className={"cinema-page"}>
            <h1>Cinema</h1>

            <div className={"cinema-filter"}>
             <select value={selectedGenre}
             onChange={(e)=>setSelectedGenre(e.target.value)}>
                 <option value={"all"}>All Genres</option>
                 {
                     genres.map((genre) => {
                         return (
                             <option key={genre.id} value={genre.id}>{genre.name}</option>
                         )
                     })
                 }


             </select>
            </div>

           <div className={"movies-grid"}>
               {
                   filterMovies.map(movie => (
                       <MovieCard key={movie.id} movie={movie} />
                   ))
               }
           </div>
        </div>
    )


}export default Cinema;