
// function Hello(){
//     return(
//     <div className="Hello">
//         <h1>Hello All Good Morning</h1>
//     </div>
//     );
// }
// export default Hello;

import React from "react"; 

//Arrow function syntax for functional component
const Welcome=()=>
{
    return<div className="welcome">
 <h1>this is Arrow function syntsx for functional component</h1>
    </div>
}
//export  default Welcome;
//without jsx
const Greet=()=>
{
    return React.createElement('div',{className:"d1"},
React.createElement('h1',null,'this is heading tag'),
"this is div tag");
} 
export{Welcome,Greet};


