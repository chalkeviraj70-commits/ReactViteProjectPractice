// in this ex. having a class component wiht normal function . 
// so with normal function we need this keyword to call our funtion and not need to parenthessis.

import { Component } from "react";

export default class NormalFunWithClassWithoutCunst extends Component{

    TestEvent(){
        alert("hello")
    }

    render(){
        return(<>
        <h1>NormalFunWithClassWithoutCunst</h1>
        <h2>Hello this is class event</h2>
        <button onClick={this.TestEvent}>click </button>
        
        
        </>)
    }
}
