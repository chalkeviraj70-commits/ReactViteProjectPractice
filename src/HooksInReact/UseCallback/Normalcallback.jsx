
import { useCallback, useState } from "react"

const Normalcallback = () => {

    let [count, setcount] = useState(0)

    let change = useCallback(() => {
        setcount(count + 1)
        console.log("change run")
    }, [])

    let change2 = useCallback(() => {
        setcount(count-1)
        console.log("hello")
    }, [count])

    return (
        <>
            <h1>{count}</h1>

            <button onClick={change}>Click</button>
            <button onClick={change2}>Click2</button>
        </>
    )
}

export default Normalcallback
