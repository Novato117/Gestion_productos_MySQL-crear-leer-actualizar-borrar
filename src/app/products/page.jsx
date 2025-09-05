
import axios from "axios";
import ProductCard from "@/components/productCard";
//mostrar todos los productos
async function fetchProducts() {
    const { data } = await axios.get('http://localhost:3000/api/products');
    return data;
}
export default async function ProductsPage() {
    const products = await fetchProducts();
    console.log(products);
    return (
        <div className="grid gap-4 grid-cols-4">
            {products.map(product => (
                <ProductCard product={product} key={product.id} />
            ))}
        </div>
    );
}
