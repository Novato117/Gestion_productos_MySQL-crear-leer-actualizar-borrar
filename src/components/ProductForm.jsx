"use client";
import { useState, useEffect } from "react";
import { useRef } from "react";
import { useRouter, useParams } from "next/navigation";
import axios from "axios";
//Parte que sirve para llenar datos del producto segun las caracteristicas
export default function ProductForm() {

    const [product, setProduct] = useState({
        name: "",
        price: 0,
        description: ""
    });//datos de el producto 
    const [file, setFile] = useState(null);
    const form = useRef(null);
    const router = useRouter();
    const params = useParams();

    const handleChange = (e) => {
        setProduct({ ...product, [e.target.name]: e.target.value });
    };
    useEffect(() => {
        if (params.id) {
            axios.get("/api/products/" + params.id).then((res) => {
                setProduct({
                    name: res.data.name,
                    price: res.data.price,
                    description: res.data.description,
                });
            });
        }
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!params.id) {
            const formData = new FormData();
            formData.append("name", product.name);
            formData.append("price", product.price);
            formData.append("description", product.description);
            if (file) {
                formData.append("image", file);
            }

            const res = await axios.post('/api/products', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            });
            console.log(res);
        } else {
            const res = await axios.put('/api/products/' + params.id, product);
            console.log(res);
        }
        form.current.reset();//limpua el formulario despues de enviar
        router.refresh();//actualiza la pagina
        router.push('/products');//redirecciona a la pagina de productos
    };
    return (
        <div className="flex">
            <form className="bg-gray-300 shadow-md rounded-md px-8 pt-6 pb-8 mb-4" onSubmit={handleSubmit} ref={form}>
                <label htmlFor="name" className="block text-gray-700 text-sm font-bold mb-2">Product Name</label>
                <input name="name" type="text" placeholder="name" onChange={handleChange} value={product.name} className="shadow appearance-none border rounded w-full px-3 py-3" autoFocus />

                <label htmlFor="price" className="block text-gray-700 text-sm font-bold mb-2">Product price</label>
                <input name="price" type="text" placeholder="00.00" onChange={handleChange} value={product.price} className="shadow appearance-none border rounded w-full px-3 py-3" />

                <label htmlFor="description" className="block text-gray-700 text-sm font-bold mb-2">Product description</label>
                <textarea name="description" rows={3} placeholder="description" onChange={handleChange} value={product.description} className="shadow appearance-none border rounded w-full px-3 py-3" />

                <label htmlFor="productImage" className="block text-gray-700 text-sm font-bold mb-2">Product image</label>
                <input type="file" className="shadow appearance-none border rounded w-full py-2 px-3 mb-2"
                    onChange={(e) => setFile(e.target.files[0])}
                />
                {file && <img src={URL.createObjectURL(file)} alt="Product" className="w-96 object-contain mx-auto mb-4" />}
                <button className="bg-blue-500 hover:bg-blue-700 cursor-pointer text-white font-bold py-2 px-4 rounded" >{params.id ? 'Update product' : 'Create product'}</button >
            </form>

        </div>
    );
}