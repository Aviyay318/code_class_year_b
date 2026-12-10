import { useState } from "react";
import "../Register/Register.css";

function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const login = () => {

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
                    <span> להרשמה</span>
                </p>

            </div>

        </div>
    )
}

export default Login;