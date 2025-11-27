import { Component } from "react";

export class Counter1 extends Component
{
    constructor()
    {
        super();
        this.state={c1:0}
    }
    setCount=()=>
    {
        this.setState({
            c1:this.state.c1+1
        })
    }

    render()
    {
        return <div>
            <h1>Count is {this.state.c1}</h1>
            <button onClick={this.setCount}>Click</button>
        </div>
    }
}