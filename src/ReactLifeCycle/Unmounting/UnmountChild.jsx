import { Component } from "react";

export default class UnmountingChild extends Component{


    componentWillUnmount(){
        console.log("this is Component UnMount ");
    }


    render(){
        return(<>
        <div>
            <h1>Component unmout run</h1>
        </div>
        
        </>)
    }
}