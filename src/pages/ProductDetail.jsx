import { Navigate, useNavigate, useParams } from "react-router-dom"
import useJsonApi from "../useJsonApi";
import { Fragment } from "react";
import { ShimmerButton, ShimmerText, ShimmerThumbnail, ShimmerTitle } from "react-shimmer-effects";
import { FaArrowLeft } from "react-icons/fa";

export default function ProductDetail(){
    
    const {id} = useParams();
    const navigate = useNavigate();

    const {data:product,isLoading} = useJsonApi(`products/${id}`);

    console.log(product);

    return(<section className="py-24">
        <button onClick={() => navigate("/")} className="bg-yellow-400 px-5 py-3 mb-5 cursor-pointer"><FaArrowLeft className="text-2xl"/></button>
            {
                isLoading 
                ? 
                    <div className="mx-auto md:max-w-[1240px] w-[90%] shadow-2xl flex flex-col gap-5 md:flex-row p-5">
                        <ShimmerThumbnail width={300}/>
                        <div className="flex-1 flex flex-col gap-5">
                            <ShimmerTitle line={1}/>
                            <ShimmerTitle line={1} />
                            
                            <ShimmerText line={5} gap={10}/>
                            <ShimmerText line={2} gap={10}/>
                            

                            <ShimmerButton className="m-2"/>
                        </div>
                    </div>
                :
                    <div className="mx-auto md:max-w-[1240px] w-[90%] shadow flex flex-col gap-5 md:flex-row p-5">
                        <div className="">
                            <img 
                            
                                src={product.images[0] || 'https://placehold.co/400'} 
                                alt={product.title} 
                                loading="lazy"
                                className="md:min-w-[300px] md:max-h-[300px] object-contain"
                                onError={(e) => {
                                    e.target.onerror = null;
                                    e.target.src = 'https://placehold.co/400'
                                }}

                            />
                            <div className="flex gap-2 mt-2">
                                <img 
                                    src={product.images[1] || 'https://placehold.co/400'} 
                                    alt={product.title}
                                    loading="lazy" 
                                    className="w-[80px] h-[80px] object-contain" 
                                    onError = {(e) => {
                                        e.target.onerror = null;
                                        e.target.src = 'https://placehold.co/400';
                                    }}
                                />
                                <img 
                                    src={product.images[2] || 'https://placehold.co/400'} 
                                    alt={product.title} 
                                    loading="lazy"
                                    className="w-[80px] h-[80px] object-contain" 
                                    onError={(e) => {
                                        e.target.onerror = null;
                                        e.target.src = 'https://placehold.co/400'
                                    }}    
                                />
                            </div>
                        </div>
                        
                        
                        <div>
                            <h2 className="text-3xl">{product.title}</h2>
                            <p><span className="font-bold">Category: </span>{product.category.name}</p>
                            <p>{product.description}</p>
                            <p>$ <span className="font-bold">{product.price}</span></p>
                        </div>

                        {/* <div className="grid grid-cols-2">
                            <button className="py-2 px-5 bg-gray-950 text-white cursor-pointer hover:bg-red-900">Buy Now</button>    
                            <button className="py-2 px-5 bg-blue-600 text-white cursor-pointer hover:bg-blue-800" onClick={() => handleView(id)}>Add to Cart</button>    
                        </div> */}
                        
                    </div>
            }

            
    </section>)
}