import { Component } from "react";

class ClassComponent extends Component
{
  render()
  {
      var a=10,b=20;
      return <div>
          <h2>This is Class first component</h2>
          <h2>This is statefull component in ReactJs</h2>
          <h3>numbers {a} and {b} having Addition result  {a+b}</h3>
      </div>
  }
}
export default ClassComponent;