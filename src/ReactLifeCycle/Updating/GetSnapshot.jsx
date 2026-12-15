import { Component } from "react";

export default class GetSnapshot extends Component{
    constructor(){
        super()
        this.state={
            id:1
        }
    }


    getSnapshotBeforeUpdate(prevProps,prevState){
        console.log("snapshot");
        console.log(prevProps);
        return {
            msg:prevState.id
    }
    // return null
    }
// Component did update method

    componentDidUpdate(prevProps,prevState,snapshot){
        console.log("component did mount");
        console.log(prevProps);
        console.log(prevState);
        console.log(snapshot.msg);
    }


    render(){
        return(<>
        <h1>hello id is{this.state.id}</h1>
        <button  onClick={()=>{this.setState({id:this.state.id +1})}}>click</button>
        
        
        </>)
    }
}