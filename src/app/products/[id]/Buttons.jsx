"use client";
import axios from "axios";
import { useRouter } from "next/navigation";
export default function Buttons({ productId }) {
    const router = useRouter();
    return (

        <div className="flex gap-x-2 justify-end mt-2">
            <button className="text-white bg-red-500 hover:bg-red-800 py-2 px-2 rounded"
                onClick={async () => {
                    if (confirm("¿Estas seguro de quieres eliminar este producto?")) {
                        const res = await axios.delete('/api/products/' + productId)
                        if (res.status === 204) {
                            router.push('/products');
                            router.refresh();
                        }
                    }
                }}
            >Delete</button>
            <button className="text-white bg-blue-500 hover:bg-blue-800 py-2 px-2 rounded"
                onClick={() => {
                    router.push('/products/edit/' + productId);
                }}
            >Edit</button>
        </div>
    )
}