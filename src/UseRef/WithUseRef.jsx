import { useRef } from "react";

const WithUseRef = () => {

    let count = useRef(0);

    function increment() {
        count.current++;
        console.log(count.current);
    }

    console.log("Component rendered");

    return (
        <>
            <h1>Hello React</h1>
            <button onClick={increment}>Click</button>
        </>
    );
};

export default WithUseRef;