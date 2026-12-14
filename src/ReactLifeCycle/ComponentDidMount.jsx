import { Component } from "react";

export default class ComponentDidMount extends Component{
    constructor(){
        super()
     this.state={
        id:1
     }
     console.log("constructor called");

    }

    componentDidMount(){
        console.log("conponent did mount");
    }

    render(){
        console.log("render");
        return(<>
        <h1>hello</h1>
        <h1>return method</h1>
        <h1>this is state id{this.state.id}</h1>

        <button  onClick={()=>{this.setState({id:102})}}>click</button>
        
        
        </>)
        
    }
}