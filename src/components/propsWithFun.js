

const PropsWithFun=(props)=>
{
    var num1=parseInt(props.num1);
    var res="";
    if(num1%2===0)
    {
       res="Num1 is EVEN";
    }
    else
    {
       res="Num1 is ODD";
    }
 return <div>
     <h1>My name is {props.name}</h1>
     <h2>State name is {props.state}</h2>
     <h3>My Education is {props.edu}</h3>
     <h4>{props.num1} is {res}</h4>
 </div>
}

const PrintName=()=>
{
    return <h1>My name is Shital</h1>
}
export{PropsWithFun,PrintName}