
// in this case  , having a class component and we declare constructor 
// and inside that we declare this.state so we want to use bind method it's calling time . 

import { Component } from "react";

export default class ClassWithConstWithNormalFun extends Component{

    constructor(){

        super()
        this.state={
            message:"welcome"
        }

    }
    Change(){
        this.setState({
            message:"good day"
        })
    }

    render(){
        return(<>
        <h1>ClassWithConstWithNormalFun</h1>
        <h2>hello  {this.state.message}</h2>
        <button onClick={this.Change.bind(this)}>click</button>
        
        </>)
    }
}