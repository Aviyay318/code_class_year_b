import './App.css'
import ToDoList from "./components/TodoList/ToDoList.jsx";
import TicTacToe from "./components/Tic-tac-toe/Tic-tac-toe.jsx";
import Register from "./components/Register/Register.jsx";
import {BrowserRouter, Route, Routes} from "react-router-dom";
import Login from "./components/Login/Login.jsx";
import {useEffect, useState} from "react";
import HomePage from "./components/HomePage/HomePage.jsx";
import Cinema from "./components/Cinema/Cinema.jsx";
import Navbar from "./components/Navbar/Navbar.jsx";
import Cookie from "js-cookie";
import MovieDetails from "./components/Cinema/MovieDetails.jsx";

function App() {
const[seconds,setSeconds]=useState(null);

// useEffect(()=>{
//     if (seconds===null || seconds===0) return
//     const timerId=setTimeout(()=>{
//         setSeconds(seconds-1)
//     },1000)
//    return () => {clearTimeout(timerId)}
// },[seconds])

    const addMyCookie=()=>{
        Cookie.set("token","1111")
        alert(Cookie.get("token"))
        Cookie.remove("token")
    }


  return (
    <>
        {/*<h1>count down</h1>*/}
        {/*{*/}
        {/*    seconds!==null&&<p>{seconds}</p>*/}
        {/*}*/}
        {/*<button onClick={()=>setSeconds(10)}>start</button>*/}

        {/*<button onClick={addMyCookie}> add cookie </button>*/}

        <BrowserRouter>
         <Navbar />


            <Routes>
                <Route path="/" element={<Login />} />
                <Route path={"/register"} element={<Register />} />
                <Route path={"/todolist"} element={<ToDoList/>}/>
                <Route path={"/tictactoe"} element={<TicTacToe/>} />
                <Route path={"/homepage"} element={<HomePage />}/>
                <Route path={"/cinema"} element={<Cinema/>} />
                <Route path={"/cinema/movies/:movieId"} element={<MovieDetails />} />
            </Routes>
        </BrowserRouter>
    </>
  )
}

export default App
