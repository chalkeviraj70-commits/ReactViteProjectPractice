import { Component } from "react";

export default class ShouldCompUpdate extends Component{
    constructor(props){
        super(props)
        this.state={
            id:1
        }
    }
    shouldComponentUpdate(nextProps,nextState){
        console.log("should Component Update");
        console.log(nextState);
        return true
    }


    render(){
        return(<>
        <h1>hello should component</h1>
        <h1>this is state:{this.state.id}</h1>
        <button  onClick={()=>{this.setState({id:this.state.id+1})}}>click</button>
        </>)
    }
}