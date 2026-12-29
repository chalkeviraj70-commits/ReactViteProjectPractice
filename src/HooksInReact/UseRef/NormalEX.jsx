import { useState } from "react";

const NormalEX = () => {

    let [count, setCount] = useState(0);

    function increment() {
        setCount(count + 1);
    }

    console.log("Component rendered");

    return (
        <>
            <h1>{count}</h1>
            <button onClick={increment}>Click</button>
        </>
    );
};

export default NormalEX;