import { NextResponse } from "next/server";
import { createConnection } from "../../../database/sql";

export async function POST(req) {
  let connection;
  const user=req.session;
  try {
    const contentType = req.headers.get("content-type") || "";
    if (!contentType.includes("multipart/form-data")) {
      return NextResponse.json(
        { error: "Invalid content type. Expected multipart/form-data" },
        { status: 400 }
      );
    }

    const formData = await req.formData();
    console.log("Received form data:");
    for (const pair of formData.entries()) {
      console.log(pair[0], ":", pair[1]);
    }

    const Rigsternumber = formData.get("Rigsternumber");
    const religion = formData.get("religion");
    const cast = formData.get("cast");
    const subcast = formData.get("subcast");
    const gothram = formData.get("gothram");
    const star = formData.get("star");
    const rassi = formData.get("rassi");
    const dosham = formData.get("dosham");
    const doahamname = formData.get("doahamname");

    if (!Rigsternumber) {
      return NextResponse.json(
        { error: "Rigsternumber is required" },
        { status: 400 }
      );
    }

    connection = await createConnection();
    console.log("Connected to the database");

    // **Check if Rigsternumber exists in users table**
    const [rows] = await connection.execute(
      "SELECT 1 FROM users WHERE Rigsternumber = ?",
      [Rigsternumber]
    );

    if (rows.length === 0) {
      return NextResponse.json(
        { error: "Rigsternumber does not exist in users table" },
        { status: 400 }
      );
    }

    await connection.execute(
      `INSERT INTO religion_information 
      (Rigsternumber, religion, cast, subcast, gothram, star, rassi, dosham, doahamname) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [Rigsternumber, religion, cast, subcast, gothram, star, rassi, dosham, doahamname]
    );

    console.log("Data inserted successfully");
    return NextResponse.json(
      { message: "Data inserted successfully" },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to insert data", details: error.message },
      { status: 500 }
    );
  } finally {
    if (connection) {
      await connection.end();
      console.log("Database connection closed");
    }
  }
}
