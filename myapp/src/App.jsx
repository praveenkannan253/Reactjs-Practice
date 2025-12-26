import Helloworld from "./core_components/1_Hello/HelloWorld"
import Greeting from "./core_components/2_Greeting/Greeting";
import GreetingClass from "./core_components/3_GreetingClass/GreetingClass";

import JSXeg from "./core_components/4_JSX/jsxeg"
import PropsEX from "./core_components/Props/props"
import Counter from "./core_components/state/state"
import EventEx from "./core_components/EventHandling/event"
import ListKeys from "./core_components/Lists/ListsKeys";
import TaskMger from "../Task_Manager/task";
import ChampList from "./core_components/Props/ChampList";

function App() {


  //return <Helloworld/>;
  //return <GreetingClass/>;
  //return <Greeting/>;
 // return <JSXeg/>;
  //return <PropsEX title="This is props title" technology={"ReactJS"}/>;
  /* return (<>
  <Counter title="Kohli" start={18}/>
  <Counter title="Rohit" start={45}/>
  <Counter title="Dhoni" start={7}/>
  </>);*/
  //return(<EventEx/>);
  //return(<ListKeys/>);
  // return(<TaskMger/>);
  return (<>
      <ChampList/>
      

  </>);
  
}

export default App
