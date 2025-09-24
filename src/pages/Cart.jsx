import { useContext } from "react"
import { ContextApi } from "../context/ContextApi"
import { useNavigate } from "react-router-dom";
import { FaTrash } from "react-icons/fa";
import emptyCart from '../assets/cart.svg';
import { motion } from 'motion/react';

export default function Cart(){
    const {state} = useContext(ContextApi);
    const navigate = useNavigate();

    console.log(state.cartItem);

    
    return(<section className="my-20">
        <div className="w-[90%] md:max-w-[1240px] mx-auto">
            {
                state.cartItem.length == 0
                ?
                <div className="flex justify-center items-center max-h-[50vh] flex-col">
                    <motion.img animate={{scale:[0.5, 1]}} transition={{duration:1}} src={emptyCart} alt="empty cart" className="w-[300px] h-[300px] object-contain" />
                    <h2 className="text-3xl">Your cart is empty</h2>
                    <p className="text-blue-500 hover:cursor-pointer" onClick={() => navigate('/')}>continue shopping</p>
                </div>
                :
                <>
                    <h2 className="text-3xl"> Your Items</h2>
                    <div className="md:flex gap-2">
                        <div className="flex-2">
                            
                            <div className="rounded flex flex-col gap-5 p-2">
                                {
                                    state.cartItem.map(product => (<div className="shadow p-2.5 flex items-center gap-2">
                                        <img src={product.images[0]} alt={product.title} className="w-[50px] h-[50p]" />
                                        <div className="flex flex-col gap-2">
                                            <h2 className="font-bold">{product.title}</h2>
                                            <p>{product.slug}</p>
                                            <p>$ <span>{product.price}</span></p>
                                            <div className="flex gap-3">
                                                <button className="shadow-gray-400 shadow px-5 rounded-full font-bold">-</button>
                                                <button>0</button>
                                                <button className="shadow-gray-400 shadow px-5 rounded-full font-bold">+</button>
                                            </div>
                                        </div>   
                                    </div>))
                                }
                            </div>
                        </div>
                        <div className=" flex-1 px-5">
                            <h2 className="text-center text-2xl uppercase">Amount</h2>
                            <div className="flex justify-between">
                                <p>No. of Items: </p>
                                <p>{state.cartItem.length}</p>
                            </div>
                            
                            <div className="flex justify-between">
                                <p>Tax: </p>
                                <p>5%</p>
                            </div>
                            <div className="flex justify-between">
                                <p>GST: </p>
                                <p>18%</p>
                            </div>
                            <hr className="border-dashed"/>
                            <div className="flex justify-between font-bold">
                                <p>Grand-Total: </p>
                                <p>200</p>
                            </div>
                        </div> 
                    </div>
                </>
            }  
        </div>
    </section>)
}