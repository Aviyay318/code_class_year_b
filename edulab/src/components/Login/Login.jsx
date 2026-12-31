import { useState } from "react";
import "../Register/Register.css";
import {Link, useNavigate} from "react-router-dom";
import axios from "axios";
import Cookie from "js-cookie";

function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    const login = () => {
      axios.post("http://localhost:8080/users/login", {
          email,password
      }).then(response => {
          if (response.data!==null){
              if (response.data.successes){
                  Cookie.set("token",response.data.token);
                  navigate("/homepage")
              }else {
                  alert("error")
              }
          }
      })
    }

    return (

        <div className="register-page" dir="rtl">

            <div className="register-card">

                <h1>התחברות</h1>

                <p className="register-subtitle">
                    ברוכים הבאים
                </p>

                <label>
                    כתובת מייל

                    <input
                        type="email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                    />
                </label>

                <label>
                    סיסמה

                    <input
                        type="password"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                    />
                </label>

                <button type="button" onClick={login}>
                    התחברות
                </button>

                <p className="auth-footer">
                    עדיין אין לך חשבון?
                    <Link to={"/register"}> להרשמה</Link>
                </p>

            </div>

        </div>
    )
}

export default Login;