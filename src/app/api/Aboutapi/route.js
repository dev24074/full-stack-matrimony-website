import { NextResponse } from "next/server";
import { createConnection } from "../../../database/sql"; 
export async function GET(req) {
  let connection;

  try {
    const { searchParams } = new URL(req.url);
    const register_number = searchParams.get("register_number");

    if (!register_number) {
      return NextResponse.json(
        { error: "Register number is required" },
        { status: 400 }
      );
    }

    connection = await createConnection();

    const [result] = await connection.execute(
      `SELECT Rigsternumber, image_url 
       FROM user_additional_details 
       WHERE Rigsternumber = ? 
       LIMIT 1;`,
      [register_number]
    );

    await connection.end();

    if (result.length === 0) {
      return NextResponse.json(
        { error: "User not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { data: result[0] },
      { status: 200 }
    );
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: error.message || "Failed to retrieve user data" },
      { status: 500 }
    );
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}