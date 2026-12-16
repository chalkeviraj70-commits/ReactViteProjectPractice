
import  { useState } from 'react';

const UseStateEx = () => {

    let fname = useState("abc");
    // let lname = useState("pqr");

    console.log(fname);
    console.log(fname[0]);
    console.log(fname[1]);

    return (
        <div>
            <h1>use state is {fname}</h1>
        </div>
    );
};

export default UseStateEx;
