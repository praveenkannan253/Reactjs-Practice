import { useState } from "react";
export default function Counter(props){
    const [count,setcount]=useState(props.start);
    return (
        <>
        
    <h2 style={{border:"1px solid brown "}} className="bg-color">{props.title}</h2>
    <p style={{backgroundColor:"orange"}}>Current count {count}</p>
    <button style={{backgroundColor:"red",border:"1px solid grey",}}onClick={()=>setcount(count+1)}>INCREASE</button>
    <button style={{backgroundColor:"red",border:"1px solid grey",}}onClick={()=>setcount(count-1)}>DECREASE</button>
    <button style={{backgroundColor:"red",border:"1px solid grey",}}onClick={()=>setcount(props.start)}>RESET</button>
        </>
    )
    

}