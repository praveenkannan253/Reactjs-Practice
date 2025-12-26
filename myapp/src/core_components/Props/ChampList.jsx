import "./t20.css";
import Champ from "./Champ";
import useFetch from "../../useFetch";
import { useEffect,useState } from "react";

export default function ChampList() {
    
const [champs,dummy,error]=useFetch("http://localhost:3001/champions")
//const [champs, setChamps] = useState(data);

  function handledelete(id) {
    if (!champs) return;
    setChamps(champs.filter(champ => champ.id !== id));
  }
  

  if (!champs) {
    return(
        <>
        {!error && <h2>Loading players...</h2>}
        {error && <p>{error}</p>}
        </>
    );
  }

  const ChampCards = champs.map(champ => (
    <Champ
      key={champ.id}
      id={champ.id}
      name={champ.name}
      role={champ.role}
      jerseyno={champ.jerseyno}
      image={champ.image}
      delete={handledelete}
    />
  ));

  return (
    <div className="card-wrapper">
      {ChampCards}
      <button onClick={() => setDummy(true)}>DUMMY</button>
      {dummy && <p>Dummy button clicked!</p>}
    </div>
  );
}
