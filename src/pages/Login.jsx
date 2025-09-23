import { useContext } from "react";
import { ContextApi } from "../context/ContextApi";
import Signup from "./Signup";
import Signin from "./Signin";

export default function Login(){
    
    const {
            loginSignup, 
        } = useContext(ContextApi);

    return(<section className="my-20">
        {
            loginSignup === 'Login'
            ?
                <Signin />
            :
                <Signup />  
        }
        
    </section>)
}