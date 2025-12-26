import {useState} from "react";
export default function EventEx(){
    const[msg,setmsg]=useState("Welcome to Event Handling");
    function updateMsg(Event){
        setmsg(Event.target.value);
    }
    return(
        <>
        <h1>Event Handling</h1>
        <input type="text" onChange={updateMsg} placeholder="Enter Your name" />
        <p>{msg}</p>
        <button className="bg-color" onClick={()=>setmsg("Thanks for subscribing")}>Click</button>
        <p>{msg}</p>
        </>
    )
}