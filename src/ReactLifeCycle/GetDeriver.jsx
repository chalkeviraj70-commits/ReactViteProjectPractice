import { Component } from "react";

export default class GetDeriver extends Component{
    constructor(props){
        console.log("constructor");
        super(props)
        console.log("super");
        console.log(props);
        this.state={
            id:1
        }
        console.log(this.state);

    }

static getDerivedStateFromProps(props, state){
    console.log("get derived method call");
    console.log(props, state);
    return null
}
// componentDidMount(){
//     console.log("component did mount method called");
// }

    render(){
        console.log("render call");

        return(<>
        <h1>
            Derived method
        </h1>
        </>)
    }
}