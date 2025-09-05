import Link from "next/link";
export default function ProductCard({ product }) {
    return (
        <Link className="bg-blue-400 rounded-lg border-gray-800 mb-3" href={`/products/${product.id}`}>
            {product.image && (<img src={product.image} className="w-full rounded-t-lg" />)}
            <div className="p-4">
                <h1 className="text-lg font-bold">{product.name}</h1>
                <h2 className="text-2xl text-slate-500">{product.price}</h2>
                <p>{product.description}</p>
            </div>
        </Link>
    );
}