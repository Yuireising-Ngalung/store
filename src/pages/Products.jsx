import { useContext } from "react"
import useJsonApi from "../useJsonApi"
import { FaHeart } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { ShimmerThumbnail, ShimmerTitle } from "react-shimmer-effects";
import { ContextApi } from "../context/ContextApi";
import SectionTitle from "../component/SectionTitle";

export default function Products(){

    const {isLoading} = useJsonApi();
    const {filterData,state,dispatch} = useContext(ContextApi);
    const navigate = useNavigate();

    const handleView = (productId) => {
        navigate(`/products/${productId}`);
    }

    const addToCart = (productId, product) => {
        dispatch({type:"ADD_TO_CART", payload:{id:productId, product: product}})
    }

    

    
    return(<section className="">
        <SectionTitle bannerText="Shop now"/>
        {state.exist && <p>{state.exist}</p>}
        <div className="max-w-[1240px] my-10 grid grid-cols-1 mx-auto px-5 md:grid gap-2 md:grid-cols-3 lg:grid-cols-5">
            {
                isLoading 
                ? 
                    Array.from({length: 10}, (_, index) => {
                        return(<div key={index} className="border rounded border-gray-300 relative flex flex-col justify-between">
                            <ShimmerThumbnail/>
                            <div className="p-3">
                                <ShimmerTitle gap={10} line={3}/>     
                            </div>
                        </div>)
                    })
                    
                :
                filterData && filterData.length > 0
                ?
                    filterData?.map(product => {

                        const {id,title, slug, images,price} = product;

                        return(<div key={id} className="border border-gray-300 relative z-0">
                            <img 
                                src={images || 'https://placehold.co/400'} 
                                loading="lazy" 
                                alt={title} 
                                className="md:h-[150px] w-full object-contain md:object-cover" 
                                onError={(e) => {
                                    e.target.onerror = null;
                                    e.target.src = "https://placehold.co/400"
                                    }
                                } 
                                onClick={() => handleView(id)}  
                            />
                            <div className="p-3">
                                <h2 className="text-gray-700 font-bold truncate">{title}</h2>
                                <p className="text-gray-700 truncate">{slug}</p>
                                <p>$ <span className="font-bold"> {price} </span></p>  
                            </div>
                            <div className="grid grid-cols-2">
                                <button className="py-2 px-5 bg-gray-950 text-white cursor-pointer hover:bg-red-900">Buy Now</button>    
                                <button className="py-2 px-5 bg-blue-600 text-white cursor-pointer hover:bg-blue-800" onClick={() => handleView(id)}>View</button>    
                            </div>
                            <FaHeart onClick={() => {addToCart(id,product)}} title="add to cart" className="absolute top-1 right-1 text-red-600 hover:text-yellow-300 text-[20px]"/>
                        </div>)

                    })
                :
                    <h2>Products are not available</h2>
            }
        </div>
        
    </section>)
}