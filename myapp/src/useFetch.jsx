import { useEffect, useState } from "react";

const useFetch = (url)=>{
      
        const [data, setData] = useState(null);
        const [dummy, setDummy] = useState(false);
        const [error,setError]=useState(null)
      useEffect(() => {
        setTimeout(()=>{
        fetch(url)
          .then(res => {
            if(!res.ok) {
                throw Error("Couldn't Retreive Data")
            }
            return res.json()
          })
          .then(data => setData(data))
          .catch((error)=>{
            console.log(error.message)
            setError(error.message)
         })
        },2000)
      }, []);

      return [data, dummy, error];

}
export default useFetch;