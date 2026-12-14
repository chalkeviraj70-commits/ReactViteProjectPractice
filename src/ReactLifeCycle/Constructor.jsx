import { Component } from "react";

export default class Constructor extends Component{
    constructor(props){
        super(props)
        console.log("this is constructor");
        console.log("super called");
        console.log(props);
    }

    render(){
        console.log("render calling");

        return(<>
        
        <h1>hello constructor</h1></>)
}
}