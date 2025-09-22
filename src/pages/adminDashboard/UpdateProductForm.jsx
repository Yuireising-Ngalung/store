import SectionHeader from "../../component/SectionHeader";

export default function UpdateProductForm(){
    return(<section>
        <SectionHeader sectionHeaderText="Update Product" />
        <div className="max-w-[500px] mx-auto shadow-2xl p-10 rounded">
            <form className="flex flex-col gap-4">
                <div>
                    <label htmlFor="productId" className="font-bold">Product ID</label>
                    <input 
                        type="text" 
                        name="productId" 
                        id="productId"
                        className="border p-2 w-[100%] rounded focus:bg-green-200" 
                        placeholder="enter product id"
                    />
                </div>
                <div>
                    <label htmlFor="title" className="font-bold">Product Title</label>
                    <input 
                        type="text" 
                        name="title" 
                        id="title"
                        className="border p-2 w-[100%] rounded focus:bg-green-200" 
                        placeholder="enter product title"
                    />
                </div>
                <div>
                    <label htmlFor="description" className="font-bold">Description</label>
                    <textarea 
                        type="text" 
                        rows={3}
                        name="description" 
                        id="description" 
                        className="border p-2 w-[100%] rounded focus:bg-green-200"
                        placeholder="enter product description"
                    />
                </div>
                <div>
                    <label htmlFor="slug" className="font-bold">Short Description</label>
                    <input 
                        type="text" 
                        name="slug" 
                        id="slug" 
                        className="border p-2 w-[100%] rounded focus:bg-green-200"
                        placeholder="enter short description"
                    />
                </div>
                <div>
                    <label htmlFor="price" className="font-bold">Product Price</label>
                    <input 
                        type="number" 
                        name="price" 
                        id="price" 
                        className="border p-2 w-[100%] rounded focus:bg-green-200"
                        placeholder="enter product price"
                    />
                </div>
                <div>
                    <button className="rounded bg-green-600 hover:bg-green-800 text-white py-2 px-5">Update Product</button>
                </div>
            </form>
        </div>
    </section>)
}