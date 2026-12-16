import { useState } from "react"

const FruitChange=()=>{
let [fname,setname]=useState("Mongo")


let change1=()=>{
    setname("Guava")
}

let change2=()=>{
    setname("Banana")
}

let change3=()=>{
    setname("Watermelon")
}

let change4=()=>{
    setname("Papaya")
}

let change5=()=>{
    setname("Orenge")
}










    return(<>
    <h1>{fname}</h1>
    <button onClick={change1}>change1</button>
    <button onClick={change2}>change2</button>
    <button onClick={change3}>change3</button>
    <button onClick={change4}>change4</button>
    <button onClick={change5}>change5</button>
    
    
    </>)
}



export default FruitChange