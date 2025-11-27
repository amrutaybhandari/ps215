const { useEffect, useState } = require("react")

const useDocumentTitle=(title)=>
{
    useEffect(()=>{
        document.title=title
    },[title])
}

export function CustomCounter()
{
   const[count,setCount]=useState(0);
   const incrementCount=()=>setCount(count+1);
   //calling custom hook useDocumentTitle()
   useDocumentTitle(`You clicked ${count} times`);
   return <div>
       <p>you clicked {count} times</p>
       <button onClick={incrementCount}>Click me</button>
   </div>
}