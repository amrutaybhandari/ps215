import { Component } from "react";
import React from "react";
class UncontrolledForm extends Component {
    constructor() {
        super();
        /* bind method to bind event handling method to 
        class and pass the arguments to function*/ 
        this.updateSubmit = this.updateSubmit.bind(this);
        this.input1 = React.createRef();
        this.input2=React.createRef();
    }
    updateSubmit(event) {
   alert('Username is  '+this.input1.current.value+" and "+" companyName is  "
    +this.input2.current.value);
        //alert("hello"+this.input1.current.value);
     // event.preventDefault();/* It prevents rendering to new page 
     // as we are creating single page app this no need to render on new page*/
    } 
   /* updateSubmit=(event)=>
    {
        alert('Username is  '+this.input1.current.value+" and "+" 
        companyName is  "+this.input2.current.value);
      
       event.preventDefault();
    }*/
    render() {
        return (<div>
            <form onSubmit={this.updateSubmit}>
                <h1>Uncontrolled Form Example</h1>
                <label>UserName:
                    <input type="text" ref={this.input1} />
                </label>
                <label><br/><br/>
                    CompanyName:
                    <input type="text" ref={this.input2} />
                </label><br/><br/>
               <button type="submit">Submit</button>
            </form>
        </div>)
    }
}
export default UncontrolledForm ;