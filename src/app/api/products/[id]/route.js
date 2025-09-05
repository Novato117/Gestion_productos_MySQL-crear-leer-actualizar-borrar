import { NextResponse } from "next/server";
import { conn } from "@/libs/mysql";
//segun el producto seleccionado mostrara su informacion 
export async function GET(request, context) {
    const params = await context.params;
    try {
        const result = await conn.query("SELECT * FROM product WHERE id = ?", [params.id,]);
        if (result.length === 0) {
            return NextResponse.json({ message: "Product not found" }, { status: 404 });
        }
        return NextResponse.json(result[0]);
    } catch (error) {
        return NextResponse.json({ message: error.message }, { status: 500 });
    }
}
//funcion para eliminar un producto 
export async function DELETE(request, context) {
    const params = await context.params;
    try {
        const result = await conn.query("DELETE FROM product WHERE id=?", [params.id]);
        if (result.affectedRows === 0) {
            return NextResponse.json({ message: "producto no encontrado" }, { status: 404, });
        }
        return new Response(null, { status: 204 });
    } catch (error) {
        return NextResponse.json({ message: error.message }, { status: 500 });
    }
}
//funcion para seleccionar un producto y despues editarlo 
export async function PUT(request, context) {
    try {
        const params = await context.params;
        const data = await request.json();
        const result = await conn.query("UPDATE product SET ? WHERE id=?", [data, params.id]);
        if (result.affectedRows === 0) {
            return NextResponse.json({ message: "Producto no encontrado" }, { status: 404 });
        }
        const updateProduct = await conn.query("SELECT * FROM product WHERE id=?", [params.id]);
        return NextResponse.json(updateProduct[0]);

    } catch (error) {
        return NextResponse.json({ message: error.message }, { status: 500 });
    }

}