import { useNavigate } from "react-router-dom"
import { useRouteError } from "react-router-dom";

export  const Error = () =>{
    const err = useRouteError();
    const naviget = useNavigate()
    const ff = () => {
        naviget(-1)
    }
    return(<>
        <h1>Error </h1>
        <pre>{err.statusText || err.message || "Unknown error"}</pre>
        <button onClick={ff}>Go back</button>
    </>)
}