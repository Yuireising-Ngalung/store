import { motion } from 'motion/react';
import heroimg from '../assets/heroimg.webp';


export default function Service(){
    return(<section className='overflow-x-hidden'>
        <div className='service_hero_section px-2 py-20 text-center max-w-[1240px] mx-auto md:flex md:justify-center md:items-center md:flex-row-reverse md:gap-5'>
            <motion.img src={heroimg} alt="" className='' animate={{x:[100,0]}} transition={{duration:2}}/>
            <motion.div 
                className='flex flex-col gap-5 justify-center items-center mt-5 md:mt-0 '
                animate={{x:[-100,0]}} transition={{duration:2}}
            >
                <h2 className='text-5xl font-bold'>Services</h2>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatum, accusamus!</p>
                <motion.button 
                    className='py-3 px-8 bg-blue-950 text-white rounded-full hover:cursor-pointer'
                    whileHover={{scale:0.9}}
                    transition={{duration:.3}}
                >Read More</motion.button>
            </motion.div>
        </div>
        
    </section>)
}