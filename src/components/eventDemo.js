import { Component } from "react";

class EventDemo extends Component
{
     constructor()
     {
         super();
         this.state={companyName:'',name:'',city:''}
        // this.changeName=this.changeName.bind(this);
     }
     changecompanyName=(event)=>
     {
         this.setState({
             companyName:event.target.value
         })
     }
     changeName(event)
     {
         this.setState({
            name:event.target.value
         })
     }
     render()
     {
         return <div>
            <h1>Enter the company name:</h1>
            <input type="text" id="cname" onChange={this.changecompanyName}/>
            <h2>U have entered company name :{this.state.companyName}</h2>
            <h1>Enter the  name:</h1>
            <input type="text" id="name" onChange={this.changeName.bind(this)}/>
            <h2>u have entered name as :{this.state.name}</h2>
            <h1>Enter the  City:</h1>
            <input type="text" id="city" 
            onChange={(event)=>{this.setState({city:event.target.value})}}/>
            <h2>u have entered city as :{this.state.city}</h2>
         </div>
     }
}
export default EventDemo;