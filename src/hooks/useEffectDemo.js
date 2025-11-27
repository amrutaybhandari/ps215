import { useEffect, useState } from "react"

export const CounterDemo=()=>
{
    const [count, setCount]=useState(1);
 
    useEffect(()=>
    {   
        console.log("UseEffect is called")
     
    },[count])
    return <div>
        <h1>Count is {count}</h1>
       <button onClick={()=>setCount(count+1)}>Increment Count</button>
    </div>

}