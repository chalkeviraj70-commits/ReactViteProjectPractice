// in this case  , having a class component and we declare constructor 
// and inside that we declare this.state and in constructor we store a bind mwthod in this.change variable
import { Component } from "react";

export default class ClassWithConstWithNormalFunBindInConst extends Component{
    constructor(){
        super()
        this.state={
            message:"Man "
        }
        this.change=this.change.bind(this)
    }
    change(){
        this.setState({
            message:"good day"
        })
    }


    render(){
        return(<>
        <h1 >ClassWithConstWithNormalFunBindInConst </h1>
        <h2>hello   {this.state.message}</h2>
        <button onClick={this.change}>click</button>
        
        </>)
    }
}