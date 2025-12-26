import { useState } from "react"

export default function TaskMger(){
    const[task,setTask]=useState([]);
    const [newtask,setNew]=useState("");
    return(
        <>
        <h1>Task Manager</h1>
        <input type="text"
        placeholder="Enter the task"
        value={newtask}
        onChange={(e)=>setNew(e.target.value)}
        
        />
        <button onClick={()=>{
            setTask([...task,{text: newtask,done: false}]);
            setNew("");
        }}
        >
            ADD
        </button>
        <ul>
            {task.map((t,index)=>(
                <li key={index} style={{textDecoration:t.done?"line-through":"none"}}>
                    <input
                      type="checkbox"
                      checked={t.done}
                      onChange={()=>{
                            setTask(
                                task.map((task,index2)=>
                                    index===index2?{...task,done:!task.done}:task)
                            );
                        }
                      }
                      />

                {t.text}</li>))}
        </ul>
        <p>Tasks:{task.length}</p>
        </>
        

    )
}