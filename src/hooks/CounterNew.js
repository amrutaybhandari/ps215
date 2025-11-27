import { useState } from "react"

export const CounterNew=()=>
{
    const [count,setCount] =useState(100);
    const [name,setName]=useState("");
    return <div>
        <h1>Count is {count}</h1><hr></hr>
        <h3>Hello {name}</h3>
        <button onClick={()=>{setCount(count-1);setName("Ram")}}>Click1</button>
    </div>
}