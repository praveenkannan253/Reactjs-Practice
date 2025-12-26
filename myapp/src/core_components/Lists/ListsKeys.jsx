
export default function ListKeys(){
    const players=["Virat","Rohit","Dhoni","Ashwin"];
    return (
        <>
        <h1>List and Keys</h1>
        <ol>
            {players.map((play,index)=>(<li key={index}>{play}</li>))}
        </ol>
        </>
    )
}