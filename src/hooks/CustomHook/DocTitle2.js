
import { useState  } from "react"
import { useDocTitle } from "./useDocTitle"

export const DocTitle2=()=>
{
    const [count,setCount]=useState(0)

  useDocTitle(count)


    return(<div>
        <button onClick={()=>setCount(count+1)}>count {count} for DoctTitle2</button>
    </div>)

}