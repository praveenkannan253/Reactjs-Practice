import { useContext } from "react";
import { UserContext } from "../context/UserContext";

function Home() {
  const user = useContext(UserContext);

  return (
    <>
      <h2>Name: {user.name}</h2>
      <h3>Role: {user.role}</h3>
    </>
  );
}

export default Home;
