import { useState, useEffect } from "react";
import "./HomePage.css";
import axios from "axios";
import Cookie from "js-cookie";

function HomePage() {

    const [date, setDate] = useState(new Date());

    useEffect(() => {

        const timer = setInterval(() => {
            setDate(new Date());
        }, 1000);

        return () => clearInterval(timer);

    }, []);

    const getMyScore=()=>{
        const token = Cookie.get("token");
        axios.get("http://localhost:8080/users/getMyScores",{
            headers:{token:token}
        }).then(
            response => {
                if (response.data!==null){
                    console.log(response.data);
                }
            }
        )
    }


    return (

        <main className="simple-home-page">

            <h1>HOME PAGE</h1>

            <div className="home-info">

                <div className="home-welcome">

                    <h2>ברוכים הבאים!</h2>

                    <p>שם המשתמש בהמשך...</p>

                </div>

                <div className="home-clock">

                    <h2>
                        {date.toLocaleTimeString("he-IL")}
                    </h2>

                    <p>
                        {date.toLocaleDateString("he-IL", {
                            weekday: "long",
                            day: "numeric",
                            month: "long",
                            year: "numeric"
                        })}
                    </p>

                </div>
                <div>
                    <button onClick={getMyScore}>get my score</button>
                </div>
            </div>

        </main>

    );
}

export default HomePage;