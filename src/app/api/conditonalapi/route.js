import { NextResponse } from "next/server";
import { createConnection } from "../../../database/sql";

export async function GET(req) {
  let connection;

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { error: "User ID is required" },
        { status: 400 }
      );
    }

    connection = await createConnection();
    const [user] = await connection.execute(
      "SELECT Rigsternumber,email ,Gender,Account_Type,mobile FROM users WHERE id = ?",
      [id]
    );

    await connection.end();

    if (user.length === 0) {
      return NextResponse.json(
        { error: "User not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { Rigsternumber: user[0].Rigsternumber, email: user[0].email,Gender: user[0].Gender,Account_Type: user[0].Account_Type,mobile: user[0].mobile },
      { status: 200 }
    );
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: error.message || "Failed to retrieve Rigsternumber" },
      { status: 500 }
    );
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}