import { Component } from "react";
import UnmountingChild from "./UnmountChild";

export default class UnmoutingStd extends Component{
    constructor(){
        super()

        this.state={
            show:false
        }
    }




    render(){
        return(<>
        <div>
                    <h1>Unmounting method</h1>
        <h1>{this.state.show ? <UnmountingChild />  : null }</h1>
        <button  onClick={()=>this.setState({show:!this.state.show})}>click</button>
        </div>
        

        
        
        </>)
    }
}