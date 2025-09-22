import { FaEnvelope, FaPhone } from "react-icons/fa";
import SectionHeader from "../component/SectionHeader";
import { FaLocationPin } from "react-icons/fa6";

export default function Contact(){
    return(<section className="min-h-[100vh]">
        <SectionHeader sectionHeaderText="Contact"/>
        <div className="grid md:grid-cols-2 gap-5 max-w-[1240px] mx-auto md:pb-52">
            <div className="flex-1 bg-gradient-to-r from-blue-900 via-blue-400 to-blue-800 text-white items-center flex py-10 px-5">
                <div className="flex gap-3 flex-col">
                    <div className="flex gap-3 ">
                        <FaPhone className="transform scale-x-[-1]"/>
                        <p> Contact us: +91 1234567890</p>
                    </div>

                    <div className="flex gap-3 ">
                        <FaEnvelope />
                        <em> Email ID: example@gmail.com</em>
                    </div>

                    <div className="flex gap-3 ">
                        <FaLocationPin />
                        <address> Address: Velachery, Chennai - 123456</address>
                    </div>
                </div>
            </div>
            <form className="flex-1 py-10 px-5 flex gap-4 flex-col">
                <div>
                    <label htmlFor="name" className="font-bold">Name</label>
                    <input 
                        type="text" 
                        name="name" 
                        id="name" 
                        placeholder="enter your name" 
                        className="border w-[100%] rounded p-3"
                    />
                </div>
                <div>
                    <label htmlFor="email" className="font-bold">Email</label>
                    <input 
                        type="text" 
                        name="email" 
                        id="email" 
                        placeholder="enter your email" 
                        className="border w-[100%] rounded p-3"
                    />
                </div>
                <div>
                    <label htmlFor="phone" className="font-bold">Phone</label>
                    <input 
                        type="number" 
                        name="phone" 
                        id="phone" 
                        placeholder="enter your phone" 
                        className="border w-[100%] rounded p-3"
                    />
                </div>
                <div>
                    <label htmlFor="message" className="font-bold">Message</label>
                    <textarea 
                        name="message" 
                        id="message" 
                        placeholder="message..." 
                        rows={5} 
                        className="border w-[100%] rounded p-3" 
                    />
                </div>
                
                <div>
                    <button className="bg-blue-600 hover:bg-blue-800 text-white py-2 px-5 rounded uppercase">Send</button>
                </div>
            </form>
        </div>

    </section>)
}