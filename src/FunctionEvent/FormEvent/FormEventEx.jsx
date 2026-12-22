const FormEventEx =()=>{

    const test=()=>{
        console.log("function trigger");
    }

    const  change=(event)=>{
        // console.log(event);
        console.log(event.target.value);
    }


    return(<>
    <input  type="text"  placeholder="Enter name"  onChange={change}></input>    
    <button  onClick={test}>click</button>
    
    </>)
}


export default FormEventEx