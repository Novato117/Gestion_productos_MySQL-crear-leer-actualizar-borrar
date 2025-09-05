import axios from "axios";
import Buttons from "./Buttons";

async function loadProduct(productId) {
    const { data } = await axios.get("http://localhost:3000/api/products/" + productId);
    console.log(data);
    return data;

}
export default async function ProductPage({ params }) {
    const { id } = await params;
    const product = await loadProduct(id);
    console.log(product);
    return (
        <section className="flex justify-center items-center h-[calc(100vh-10rem)] ">
            <div className="flex w-4/6 h-2/5justify-center ">
                <div className="p-6 bg-blue-500 w-1/3">
                    <p className="text-2xl font-bold mb-3">{product.name}</p>
                    <p className="text-2xl font-bold"> {product.price}</p>
                    <p className="text-slate-700"> {product.description}</p>
                    <Buttons productId={product.id} />
                </div>
                <img src={product.image} className="w-1/3" />
            </div>
        </section>
    )
}