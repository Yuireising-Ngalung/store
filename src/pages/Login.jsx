import { useContext } from "react";
import SectionHeader from "../component/SectionHeader";
import { ContextApi } from "../context/ContextApi";
import Signup from "./Signup";

export default function Login(){
    
    const {
            loginSignup, 
            setLoginSignup, 
            handleLogin,
            email, setEmail,
            password, setPassword,
            errorMsg
        } = useContext(ContextApi);

    return(<section className="my-20">
        {
            loginSignup === 'Login'
            ?
            <>
                <SectionHeader sectionHeaderText={loginSignup}/>
                <div className="max-w-[500px] mx-auto shadow-2xl p-10 rounded">
                    <form className="flex flex-col gap-4" onSubmit={handleLogin}>
                        <p className="text-red-500">{errorMsg}</p>
                        <div>
                            <label htmlFor="email" className="font-bold">Email</label>
                            <input 
                                type="text" 
                                name="email" 
                                id="email"
                                className="border p-2 w-[100%] rounded focus:bg-green-200" 
                                placeholder="enter email id"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                        <div>
                            <label htmlFor="password" className="font-bold">Password</label>
                            <input 
                                type="text" 
                                name="password" 
                                id="password" 
                                className="border p-2 w-[100%] rounded focus:bg-green-200"
                                placeholder="enter password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>
                        <div>
                            <button className="rounded bg-blue-600 hover:bg-blue-800 text-white py-2 px-5">Login</button>
                        </div>
                        <div>
                            <p>No Account? <span className="text-blue-600 cursor-pointer" onClick={() => setLoginSignup("Signup")}>Signup</span></p>
                        </div>
                    </form>
                </div>
            </>
            :
                <Signup />  
        }
        
    </section>)
}