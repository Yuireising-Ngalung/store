import { useEffect, useState } from "react";

export default function useJsonApi(endpoints='products'){
    const [data, setData] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(false);

    const baseUrl = async () => {
        try{

            const response = await fetch(`https://api.escuelajs.co/api/v1/${endpoints}`);
            const data = await response.json();
            setIsLoading(false);
            setData(data);

        }
        catch(e){
            setError(e);
        }
        
    }

    useEffect(()=>{
        baseUrl()
    },[])

    return {data,isLoading,error};
}