import './App.css'
import ToDoList from "./components/TodoList/ToDoList.jsx";
import TicTacToe from "./components/Tic-tac-toe/Tic-tac-toe.jsx";
import Register from "./components/Register/Register.jsx";
import {BrowserRouter, Route, Routes} from "react-router-dom";
import Login from "./components/Login/Login.jsx";

function App() {


  return (
    <>

        <BrowserRouter>


            <Routes>
                <Route path="/" element={<Login />} />
                <Route path={"/register"} element={<Register />} />
                <Route path={"/todolist"} element={<ToDoList/>}/>
                <Route path={"/tictactoe"} element={<TicTacToe/>} />
            </Routes>
        </BrowserRouter>
    </>
  )
}

export default App
