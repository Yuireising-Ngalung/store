import { useContext, useState } from "react";
import { FaBars, FaCartArrowDown, FaSearch } from "react-icons/fa";
import { Link } from "react-router-dom";
import { ContextApi } from "../context/ContextApi";
import { FaRightToBracket, FaXmark } from "react-icons/fa6";
import { motion,useScroll } from "motion/react";

export default function Header(){

    const {scrollYProgress} = useScroll();

    const {search, setSearch, handleSearchProduct, state} = useContext(ContextApi);

    const [showSideMenu, setshowSideMenu] = useState(false);

    const handleNavSidebar = () => {
        setshowSideMenu(!showSideMenu ? true : false);
    }

    return(<>
    {/* <motion.div className="bg-pink-700 h-2 w-full fixed top-0 z-10" style={{scaleX:scrollYProgress, transformOrigin:"left"}}></motion.div> */}
    <section className="bg-blue-950 text-white z-10 sticky top-0 p-5 flex gap-5 justify-between items-center flex-wrap md:flex-nowrap">
    
        <div className="flex w-full md:w-auto justify-between items-center gap-3">
            <div className="flex items-center gap-4">
                <FaBars className="md:hidden text-3xl font-bold hover:text-yellow-500" onClick={() => handleNavSidebar()}/>
                <Link to='/'><span className="text-yellow-500 italic">My</span>Store</Link>
            </div>
            <div className="flex items-center gap-4">
                <Link to='/login'><FaRightToBracket className="md:hidden text-2xl"/></Link>
                <Link to='/cart'>
                    <FaCartArrowDown className="md:hidden text-2xl"/>
                    <span className="md:hidden absolute top-1 right-4 rounded-full px-2 text-white font-bold">{state.cartItem.length}</span>
                </Link>
            </div>
        </div>
        <form className="w-full flex justify-center" onSubmit={handleSearchProduct}>
            <input 
                type="search"
                placeholder="search..."
                className="outline-1 rounded-l py-2 px-4 w-[100%] md:w-[50%] focus:outline-yellow-500"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />
            <button className="outline px-4 rounded-r hover:bg-yellow-500"><FaSearch /></button>
        </form>
           

        {/* Tablet or Laptop Navagation */}
        <nav className="hidden uppercase justify-end md:flex gap-3">
            <Link to="/service" className="">Service</Link>
            <Link to="/contact" className="">Contact</Link>
            <Link to='/login'><FaRightToBracket className="text-2xl"/></Link>
            <Link to='/cart' className="relative">
                <span className="absolute -top-4 -right-3 bg-white rounded-full px-2 text-red-600">{state.cartItem.length}</span>
                <FaCartArrowDown className="text-2xl"/>
            </Link>
        </nav>

        {/* Mobile and Small Device SibeMenu */}
        <nav className={showSideMenu  ? `w-[100%] bg-white fixed top-0 min-h-[100vh] text-black left-0 flex flex-col` : `hidden`}>
            <FaXmark className="absolute text-4xl font-bold text-white right-4 top-4 hover:text-yellow-500" onClick={() => handleNavSidebar()}/>

            <div className="bg-blue-950 h-[20vh] flex justify-center items-center">
                <Link to='/' className="text-white text-4xl"><span className="text-yellow-500 italic">My</span>Store</Link>
            </div>
            <Link to="/service" className="w-[100%] p-3 uppercase hover:bg-blue-950 hover:text-white hover:duration-300">Service</Link>
            <Link to="/contact" className="w-[100%] p-3 uppercase hover:bg-blue-950 hover:text-white hover:duration-300">Contact us</Link>
        </nav>
    
      
        
    </section>
    
    </>)
}