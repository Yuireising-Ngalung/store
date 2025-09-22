import { useContext } from "react"
import { ContextApi } from "../context/ContextApi"
import { useNavigate } from "react-router-dom";

export default function Cart(){
    const {state} = useContext(ContextApi);
    const navigate = useNavigate();
    return(<section className="my-20">
        <div className="w-[90%] md:max-w-[1240px] mx-auto">
            {
                state.cartItem.length == 0
                ?
                <div className="flex justify-center items-center max-h-[50vh] flex-col">
                    <h2 className="text-3xl">Your cart is empty</h2>
                    <p className="text-blue-500 hover:cursor-pointer" onClick={() => navigate('/')}>continue shopping</p>
                </div>
                :
                <div className="md:flex gap-2">
                    <div className="bg-amber-500 flex-2">
                        <h2 className="text-3xl"> Your Items</h2>
                        {
                            state.cartItem.map(product => {
                                return(<>
                                    {product}
                                </>)
                            })

                        } 
                    </div>
                    <div className=" flex-1 px-5">
                        <h2 className="text-center text-2xl uppercase">Amount</h2>
                        <div className="flex justify-between">
                            <p>Sub-Total: </p>
                            <p>100</p>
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
            }  
        </div>
    </section>)
}