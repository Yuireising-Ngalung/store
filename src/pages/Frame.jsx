import { motion, useScroll, useTransform } from "motion/react";

export default function Frame(){

    const { scrollYProgress } = useScroll();
    const rotate = useTransform(scrollYProgress, [0,1], [0,360])

    return(<section className="overflow-hidden">
    
        <div className="min-h-[50vh] bg-pink-100 flex justify-center items-center">
            <motion.div 
                animate = {{rotate:360, scale:[1,1.3,1], x:[0,100,-100, 0]}}
                transition={{duration:3, repeat:Infinity, ease:"linear",velocity:10}}
                className="shadow w-[30px] h-[30px] bg-slate-800 p-10 capitalize text-white rounded-2xl mt-10 mx-auto"
            >
            </motion.div>

            <motion.div 
                animate = {{rotate:360, scale:[1,1.3,1]}}
                transition={{duration:3, repeat:Infinity, ease:"linear",velocity:10}}
                className="shadow w-[30px] h-[30px] bg-yellow-800 p-10 capitalize text-white rounded-2xl mt-10 mx-auto"
            >
            </motion.div>

            <motion.div 
                animate = {{rotate:360, scale:[1,1.3,1], x:[0,-100,100, 0]}}
                transition={{duration:3, repeat:Infinity, ease:"linear",velocity:10}}
                className="shadow w-[30px] h-[30px] bg-blue-800 p-10 capitalize text-white rounded-2xl mt-10 mx-auto"
            >
            </motion.div>
        </div>
        

        <div className="py-[50px] md:flex md:justify-center md:items-center gap-5 bg-yellow-100">
            <motion.div initial={{opacity:0}} animate={{x:[-150, 0], opacity:1}} transition={{duration:2}} className="bg-gray-400 w-[100%] md:w-[250px] h-[250px]"></motion.div>
            <motion.div initial={{opacity:0}} animate={{scale:[0.5,1], opacity:1}} transition={{duration:2}} className="bg-gray-400 w-[100%] md:w-[250px] h-[250px]"></motion.div>
        </div>
        <div className="py-[50px] md:flex md:justify-center md:items-center gap-5 bg-green-100">
            <motion.div initial={{opacity:0}} animate={{x:[-150, 0], opacity:1}} transition={{duration:2}} className="bg-gray-400 w-[100%] md:w-[250px] h-[250px]"></motion.div>
            <motion.div style={{rotate}} className="bg-blue-900 w-[100%] md:w-[250px] h-[250px]"></motion.div>
        </div>
        <div className="py-[50px] md:flex md:justify-center md:items-center gap-5 bg-orange-100">
            <motion.div initial={{opacity:0}} animate={{x:[-150, 0], opacity:1}} transition={{duration:2}} className="bg-gray-400 w-[100%] md:w-[250px] h-[250px]"></motion.div>
            <motion.div initial={{opacity:0}} animate={{scale:[0.5,1], opacity:1}} transition={{duration:2}} className="bg-gray-400 w-[100%] md:w-[250px] h-[250px]"></motion.div>
        </div>
        <div className="py-[50px] md:flex md:justify-center md:items-center gap-5 bg-orange-100">
            <motion.div initial={{opacity:0}} animate={{x:[-150, 0], opacity:1}} transition={{duration:2}} className="bg-gray-400 w-[100%] md:w-[250px] h-[250px]"></motion.div>
            <motion.div initial={{opacity:0}} animate={{scale:[0.5,1], opacity:1}} transition={{duration:2}} className="bg-gray-400 w-[100%] md:w-[250px] h-[250px]"></motion.div>
        </div>
        <div className="py-[50px] md:flex md:justify-center md:items-center gap-5 bg-orange-100">
            <motion.div initial={{opacity:0}} animate={{x:[-150, 0], opacity:1}} transition={{duration:2}} className="bg-gray-400 w-[100%] md:w-[250px] h-[250px]"></motion.div>
            <motion.div initial={{opacity:0}} animate={{scale:[0.5,1], opacity:1}} transition={{duration:2}} className="bg-gray-400 w-[100%] md:w-[250px] h-[250px]"></motion.div>
        </div>


            
    </section>)
    
}