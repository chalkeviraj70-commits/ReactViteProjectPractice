import React, { Component } from "react"

class Mount extends Component{
    constructor()
    {
        super()
        this.state={
               id:1
        }
    }

    render(){
        return(<>
        
        <h1>this is Mounting {this.state.id}</h1>
        
        </>)
    }
}

export default Mount