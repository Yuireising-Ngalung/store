import { useContext } from "react"
import { ContextApi } from "../context/ContextApi"
import useJsonApi from "../useJsonApi"
import { FaEdit, FaTrash } from "react-icons/fa";

export default function AdminDashboard(){

    const {data:products, isLoading, error} = useJsonApi();

    return(<section>
        <div className="mx-auto max-w-[1240px]">
            <table className="border w-full">
                <thead>
                    <tr className="bg-blue-900 text-white">
                        <th className="border border-black p-2">SI. No.</th>
                        <th className="border border-black p-2">Title</th>
                        <th className="border border-black p-2">Description</th>
                        <th className="border border-black p-2">Price</th>
                        <th className="border border-black p-2">Action</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        products && products.length > 0 
                        ?
                            products.map(product => {
                                const {id,title,description,price} = product;

                                return(<tr key={id}>
                                    <td className="border p-2">{id}</td>
                                    <td className="border p-2">{title}</td>
                                    <td className="border p-2">{description}</td>
                                    <td className="border p-2">{price}</td>
                                    <td className="border p-2">
                                        <button className="w-full bg-blue-500 py-2 rounded text-white mt-1"><FaEdit className="text-center w-full"/></button>
                                        <button className="w-full bg-red-500 py-2 rounded text-white mt-1"><FaTrash className="text-center w-full"/></button>
                                    </td>
                                </tr>)
                            })
                        :
                            <tr>
                                <td colSpan={10}>Products not available</td>
                            </tr>
                    }
                </tbody>
            </table>
        </div>
    </section>)
}