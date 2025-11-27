import { AddressContext, UserContext } from "../App"
import { useContext } from "react"
import React from "react"
export const ComponentF=()=>
{ 
    const user= useContext(UserContext)
     const address=useContext(AddressContext) 
    return(<div>
   <h1>In ComponentF Values are:</h1>
<hr></hr>     
     {user} and {address} 
    <UserContext.Consumer>
        {
        user=>{
            return(
    <AddressContext.Consumer>
                    {
    address=>{
         return(
         <div>
   user context value {user},Address context val {address}
       </div>
          )
      }
       }
      </AddressContext.Consumer>
     )
        }
    }
    </UserContext.Consumer>
    </div>)
} 