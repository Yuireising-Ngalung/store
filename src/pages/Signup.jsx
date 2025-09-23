import { useContext } from "react"
import { ContextApi } from "../context/ContextApi"
import SectionHeader from "../component/SectionHeader";

export default function Signup(){

    const {
        loginSignup, 
        handleSignup, 
        setLoginSignup,
        username,setUsername,
        email, setEmail,
        password, setPassword,
        confirmPassword, setConfirmPassword,
        errorMsg
    } = useContext(ContextApi);

    return(<>
        <SectionHeader sectionHeaderText={loginSignup}/>
        <div className="max-w-[500px] mx-auto shadow-2xl p-10 rounded">
            <form className="flex flex-col gap-4" onSubmit={handleSignup}>
                <div>
                    <label htmlFor="username" className="font-bold">Username</label>
                    <input 
                        type="text" 
                        name="username" 
                        id="username"
                        className="border p-2 w-[100%] rounded focus:bg-green-200" 
                        placeholder="enter username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                    />
                </div>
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
                    <label htmlFor="cpassword" className="font-bold">Confirm Password</label>
                    <input 
                        type="text" 
                        name="cpassword" 
                        id="cpassword" 
                        className="border p-2 w-[100%] rounded focus:bg-green-200"
                        placeholder="enter confirm password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                    />
                    <p className="text-red-500">{errorMsg}</p>
                </div>
                <div>
                    <button className="rounded bg-blue-600 hover:bg-blue-800 hover:duration-1000 text-white py-2 px-5">Sign up</button>
                </div>
                <div>
                    <p>Already have Account? <span className="text-blue-600 cursor-pointer" onClick={() => setLoginSignup("Login")}>Login</span></p>
                </div>
            </form>
        </div>
    </>)
}