import { Component } from "react";

export default class ClassWithConstWithArrowfun extends Component
{
    constructor(){
        super()
        this.state={
            message:"dear"
        }
    }

    change=()=>{
        this.setState({
            message:"good day"
        })
    }

    render(){
        return(<>

        <h1>Class with const with arrow funtion</h1>
        <h2>hello {this.state.message}</h2>
        <button onClick={this.change}>click</button>
        
        
        </>)
    }
}