function ScreeningCard({screening ,onSelect}) {


    const date = new Date(screening.startTime);

    return(
        <button onClick={()=>onSelect(screening.id)}>
            <div>
              {date.toLocaleDateString("he-IL")}
            </div>
           <div>
                {date.toLocaleTimeString("he-IL",{hour:"2-digit",minute:"2-digit"})}
           </div>
            <p>hall type : {screening.hallType}</p>
        </button>
    )


}export default ScreeningCard;