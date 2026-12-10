import './App.css'
import ToDoList from "./components/TodoList/ToDoList.jsx";
import TicTacToe from "./components/Tic-tac-toe/Tic-tac-toe.jsx";
import Register from "./components/Register/Register.jsx";
import {BrowserRouter, Route, Routes} from "react-router-dom";
import Login from "./components/Login/Login.jsx";
import {useEffect, useState} from "react";

function App() {
const[seconds,setSeconds]=useState(null);

useEffect(()=>{
    if (seconds===null || seconds===0) return
    const timerId=setTimeout(()=>{
        setSeconds(seconds-1)
    },1000)
   return () => {clearTimeout(timerId)}
},[seconds])

  return (
    <>
        <h1>count down</h1>
        {
            seconds!==null&&<p>{seconds}</p>
        }
        <button onClick={()=>setSeconds(10)}>start</button>
        {/*<BrowserRouter>*/}


        {/*    <Routes>*/}
        {/*        <Route path="/" element={<Login />} />*/}
        {/*        <Route path={"/register"} element={<Register />} />*/}
        {/*        <Route path={"/todolist"} element={<ToDoList/>}/>*/}
        {/*        <Route path={"/tictactoe"} element={<TicTacToe/>} />*/}
        {/*    </Routes>*/}
        {/*</BrowserRouter>*/}
    </>
  )
}

export default App
