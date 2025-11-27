import { useEffect } from "react"
/**customhook effect */
export const useDocTitle=(count)=>
{
    useEffect(()=>
    {
        document.title=`count ${count}`
    })
}