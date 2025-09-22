import { useState } from "react";

export default function useApi(){
    const [data, setData] = useState(null);

    const baseUrl = async (endpoints = "Products") => {
        const response = await fetch(`https://fakestoreapi.com/${endpoints}`);
        const data = await response.json();
        setData(data);
    }

    return {data, baseUrl};
}