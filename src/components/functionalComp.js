import React from "react"

const FunWithoutJSX=()=>
{
  return React.createElement('div',{style:{color:'purple',backgroundColor:'skyblue'}},"This is Div Tag without JSX",React.createElement('p',{style:{color:'red'}},"This is paragraph tag"))
}

const FunWithJSX=()=>
{
  return <h1>This is Paragraph tag with JSX</h1>
}
export {FunWithJSX,FunWithoutJSX}