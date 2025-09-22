import { useEffect, useReducer, useState } from "react";
import { ContextApi } from "./ContextApi";
import useApi from "../useApi";
import useJsonApi from "../useJsonApi";
import { reducer } from "../reducer/reducer";

export default function ContextProvider({children}){
    const {data, baseUrl} = useApi();
    const {data:products} = useJsonApi();
    const [search, setSearch] = useState('');
    const [filterData, setFilterData] = useState([]);
    const [loginSignup, setLoginSignup] = useState('Login');

    //Login and Signup state
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword]= useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [errorMsg, setErrorMsg] = useState('');

    useEffect(() => {
        baseUrl()
    }, [])

    useEffect(() => {
        // if(data){
        //     setFilterData(data);
        // }

        if(products){
            setFilterData(products);
        }
    },[data, products])



    // Reducer Hook
    const initialState = {
        count:0,
        cartItem:[],
    }
    const [state,dispatch] = useReducer(reducer, initialState)

    // Handle Search or filter
    const handleSearchSubmit = (e) => {
        e.preventDefault();

        if(search.trim() === null){
            setFilterData(data);
            return;
        }

        const lowerSearch = search.toLowerCase();

        const filterData = data?.filter(product => 
            product.title.toLowerCase().includes(lowerSearch)||
            product.price.toString().includes(lowerSearch)||
            product.description.toLowerCase().includes(lowerSearch)
        )

        setFilterData(filterData);
        
    }

    // handle delete

    const handleDelete = (productId) => {
        const deleteProduct = filterData?.filter(product => product.id !== productId)

        setFilterData(deleteProduct);
    }


    // handle update
    const handleUpdate = (productId) => {
        const update = {title:"Testing", description:"This is a testing update"};

        const updateProduct = filterData?.map(product => {
            if(product.id === productId){
                return {...product, ...update}
            }
            return product
        })

        setFilterData(updateProduct);
    } 

    // handle signup
    const handleSignup = (e) => {
        e.preventDefault();

        if(password !== confirmPassword){
            setErrorMsg('Password and Confirm Password should be same')
        }
        else{
            const payload = {
                username: username,
                email: email,
                password: password,
                confirm_Password: confirmPassword,
                role:'user'
            }
            
            fetch("http://localhost:8000/users", {
                method:"POST",
                headers:{
                    'Content-Type' : 'application/json'
                },
                body:JSON.stringify(payload)
            })

            alert("Signup Successfully");

            setUsername('')
            setEmail('')
            setPassword('')
            setConfirmPassword('')
            setLoginSignup('Login');
            setErrorMsg('');
        }

    }

    // handle Login
    const handleLogin = async (e) => {
        e.preventDefault();

        try{
            const response = await fetch(`http://localhost:8000/users?email=${email}&password=${password}`)
            const data = await response.json();

            if(data.length > 0){
                alert("Login successful");
                setErrorMsg('');
            }
            else{
                setErrorMsg("Invalid email or password");
            }
        } catch(err){
            setErrorMsg("Something went wrong");
        }
        
    }

    const handleSearchProduct = (e) => {
        e.preventDefault()

        console.log(search);

        if(search.trim() === null){
            setFilterData(products);
            return
        }

        const searchProductlowercase = search.toLowerCase();

        const filterProduct = products?.filter((product) => 
            product.title.toLowerCase().includes(searchProductlowercase)||
            product.price.toString().includes(searchProductlowercase) ||
            product.slug.toLowerCase().includes(searchProductlowercase)
        )

        setFilterData(filterProduct);

    }

        


    return(<ContextApi.Provider value={
        {
            state,dispatch,
            filterData,
            search,
            setSearch,
            handleSearchSubmit,
            handleSearchProduct,
            handleDelete,
            handleUpdate,
            loginSignup,
            setLoginSignup,
            handleSignup,
            handleLogin,
            username,setUsername,email,setEmail,password,setPassword, confirmPassword, setConfirmPassword,errorMsg

        }  
    }>
        {children}
    </ContextApi.Provider>)
}