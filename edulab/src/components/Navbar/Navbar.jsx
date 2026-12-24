import {NavLink, Route, useLocation} from "react-router-dom";
import "./Navbar.css"

function Navbar() {

    const location = useLocation();

    if(location.pathname === '/' || location.pathname ==="/register") {
        return
    }
    return (
        <nav className={"navbar"}>
            <NavLink to={"/homepage"}>עמוד הבית</NavLink>
            <NavLink to={'/todolist'}> משימות </NavLink>
            <NavLink to={'/tictactoe'}> איקס עיגול </NavLink>
            <NavLink to={"/cinema"}>קולנוע </NavLink>
        </nav>


    )

}export default Navbar;