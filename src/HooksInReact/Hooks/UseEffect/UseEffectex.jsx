
import React, { useEffect, useState } from "react";

const EffectUpdate = () => {

    let [count, setcount] = useState(0);

     function display() {
        console.log("useEffect increase called");
        // console.log(use );
    }

    
    let inc = () => {
        setcount(count + 1);
        // console.log("use effect called");
    }

    let reset=()=>{
        setcount(0)
        console.log("reset");
    }
    
    useEffect(display,[])
    


    // console.log("use effect called");

    // useEffect(() => {
    //     console.log("use effect called");
    // })

    // useEffect(display, [])

    

    return (
        <div>
            <h1>{count}</h1>

            <button onClick={inc}>click</button>
            {/* <button onClick={reset}>click2</button> */}
        </div>
    )
}

export default EffectUpdate;
