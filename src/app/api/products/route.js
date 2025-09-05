import { NextResponse } from "next/server";
import { conn } from "@/libs/mysql";
import { writeFile } from 'fs/promises';
import { v2 as cloudinary } from 'cloudinary';
import path from 'path'

// Configuracion de cloudinary
cloudinary.config({
    cloud_name: process.env.cloud_name,
    api_key: process.env.api_key,
    api_secret: process.env.api_secret
});

export async function GET() {
    try {
        const results = await conn.query("SELECT * FROM product");
        return NextResponse.json(results);
    } catch (error) {
        return NextResponse.json({ message: error.message, }, { status: 500, });
    }
}
//colocar productos en la base de datos
export async function POST(request) {

    try {
        const data = await request.formData();
        const image = data.get("image");
        if (!data.get("name")) {
            return NextResponse.json({ message: "Name is required" }, { status: 400 });
        }
        console.log({ image: data.get("image"), });
        if (!image) {
            return NextResponse.json({ message: "Image is required" }, { status: 400 });
        }

        const bytes = await image.arrayBuffer()
        const buffer = Buffer.from(bytes)

        const filePath = path.join(process.cwd(), 'public', image.name)
        await writeFile(filePath, buffer);
        const res = await cloudinary.uploader.upload(filePath);
        console.log(res);
        const results = await conn.query("INSERT INTO product SET ?", {
            name: data.get("name"),
            description: data.get("description"),
            price: data.get("price"),
            image: res.secure_url,
        });

        return NextResponse.json({
            name: data.get("name"),
            description: data.get("description"),
            price: data.get("price"),
            id: results.insertId,
        });


    } catch (error) {
        console.error(error);
        return NextResponse.json({ message: error.message, }, { status: 500, });
    }
}