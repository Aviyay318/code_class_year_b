import { useState } from "react";
import axios from "axios";
import "./Register.css";
import {useNavigate} from "react-router-dom";

function Register() {

    const [firstname, setFirstname] = useState("");
    const [lastname, setLastname] = useState("");
    const [email, setEmail] = useState("");
    const [age, setAge] = useState("");
    const [phone, setPhone] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    const register = (e) => {
     e.preventDefault();
     axios.post("http://localhost:8080/users/register", {
         firstname ,lastname ,email,age,phone,password
     }).then(
         response => {
             if (response.data!==null){
                 if (response.data.successes){
                     navigate("/")
                 }else {
                     alert("error")
                 }
             }
         }
     )
    }

    return (

        <div className="register-page" dir="rtl">

            <form className="register-card"
                  onSubmit={register}>

                <h1>הרשמה</h1>

                <p className="register-subtitle">
                    יצירת חשבון חדש במערכת
                </p>

                <label>
                    שם פרטי

                    <input
                        type="text"
                        value={firstname}
                        onChange={e => setFirstname(e.target.value)}
                    />
                </label>

                <label>
                    שם משפחה

                    <input
                        type="text"
                        value={lastname}
                        onChange={e => setLastname(e.target.value)}
                    />
                </label>

                <label>
                    גיל

                    <input
                        type="number"
                        min={0}
                        max={130}
                        value={age}
                        onChange={e => setAge(e.target.value)}
                    />
                </label>

                <label>
                    אמייל

                    <input
                        type="text"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                    />
                </label>

                <label>
                    מספר טלפון

                    <input
                        type="tel"
                        value={phone}
                        onChange={e => setPhone(e.target.value)}
                    />

                    {phone.length < 10 &&
                        <span className="register-error">
                            מספר הטלפון חייב להכיל 10 ספרות
                        </span>
                    }

                </label>
                <label>
                    סיסמא

                    <input
                        type="password"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                    />
                </label>
                <button type="submit">
                    הרשמה
                </button>

            </form>

        </div>
    )
}

export default Register;