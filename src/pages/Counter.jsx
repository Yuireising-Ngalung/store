import { useContext } from "react"
import { ContextApi } from "../context/ContextApi"

export default function Counter(){

    const {state,dispatch} = useContext(ContextApi);

    return(<section>
        <h1 className="text-2xl">Count: {state.count}</h1>
        <button className="border p-2 mx-2" onClick={() => dispatch({type:'increment'})}>Increment</button>
        <button className="border p-2 mx-2" onClick={() => dispatch({type:'decrement'})}>Decrement</button>
        <button className="border p-2 mx-2" onClick={() => dispatch({type:'reset'})}>Reset</button>
    </section>)
}