
import { NextResponse } from "next/server";
import connectDB from "../../../lib/db";
import Product from "../../../models/product";

export async function POST(request) {
  try {
    await connectDB();

    const body = await request.json();

    const product = await Product.create(body);

    return NextResponse.json(
      {
        success: true,
        message: "Product created successfully!",
        product,
      },
      { status: 201 }
    );

  } catch (error) {
    console.error("Product creation error:", error);

    return NextResponse.json(
      {
        success: false,
        message: error.message,
      },
      { status: 500 }
    );
  }
}
