import { Component } from "react";

export default class ClassWithConstCallUsingArrowFun extends Component{
    constructor(){

        super()
        this.state={
            message:"welcome"
        }
    }


    change(){
        this.setState({
            message:"good day"
        })
    }
    render(){
        return(<>
        <h1>Class with const call using arrow fun</h1>
        <h2>hello {this.state.message}</h2>
        <button  onClick={()=>this.change()}>click</button>
        
        
        </>)
    }
}