import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";

export async function GET() {
  try {
    const db = await connectDB();

    // Test the connection by checking if mongoose is connected
    const isConnected = db.connection.readyState === 1;

    if (isConnected) {
      return NextResponse.json({
        success: true,
        message: "Database connected successfully!",
        connectionState: db.connection.readyState,
        dbName: db.connection.name,
        host: db.connection.host,
      });
    } else {
      return NextResponse.json(
        {
          success: false,
          message: "Database connection failed",
          connectionState: db.connection.readyState,
        },
        { status: 500 }
      );
    }
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        message: "Database connection error",
        error: error.message,
      },
      { status: 500 }
    );
  }
}
