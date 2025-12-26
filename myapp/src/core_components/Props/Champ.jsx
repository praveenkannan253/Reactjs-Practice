import { useState } from "react";


export default function Champ(props){

    let [Purchased,setPurchased]=useState(false)
    function buycard(dis){
        console.log(props.name,"Purchased with",dis,"% discount")
        setPurchased(true)
        console.log(Purchased)
    }
    return(
        <div className="card">
            <img src={props.image} alt={props.name} />
            <h3>{props.name}</h3>
            <p>{props.role}</p>
            <span>{props.jerseyno}</span>
            <br></br>
            <button onClick={()=>buycard(20)}>Buy Now</button>
            <p>{Purchased?"Purchased!!":"Get it now!!"}</p>
            <button onClick={()=>props.delete(props.id)}>Delete</button>
        </div>
    );
}
