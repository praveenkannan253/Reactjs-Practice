import { UserContext } from "./context/UserContext";
import Home from "./components/Home";

function App() {
  const user = {
    name: "Praveen",
    role: "Developer"
  };

  return (
    <UserContext.Provider value={user}>
      <Home />
    </UserContext.Provider>
  );
}

export default App;
