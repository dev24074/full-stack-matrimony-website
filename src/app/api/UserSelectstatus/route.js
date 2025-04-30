import { NextResponse } from "next/server";
import { createConnection } from "../../../database/sql";

export async function POST(req) {
  let connection;
  try {
    const contentType = req.headers.get("content-type") || "";
    if (!contentType.includes("multipart/form-data")) {
      return NextResponse.json(
        { error: "Invalid content type. Expected multipart/form-data" },
        { status: 400 }
      );
    }
    const formData = await req.formData();
    const selectUserId = formData.get("Selectuser_id");
    const selectedPersonUserId = formData.get("Selected_person_user_id");
    let userStatus = formData.get("userSelectStatus");
    if (!selectUserId || !selectedPersonUserId || !userStatus) {
      return NextResponse.json(
        { error: "All fields (Selectuser_id, Selected_person_user_id, userSelectStatus) are required" },
        { status: 400 }
      );
    }
    if (!["True", "False"].includes(userStatus)) {
      return NextResponse.json(
        { error: "Invalid userSelectStatus. Must be 'True' or 'False'" },
        { status: 400 }
      );
    }
    connection = await createConnection();
    console.log("Connected to the database");
    await connection.execute(
      `INSERT INTO userselect (Selectuser_id, Selected_person_user_id, userSelectStatus) VALUES (?, ?, ?)`,
      [selectUserId, selectedPersonUserId, userStatus]
    );

    console.log("Data inserted successfully");
    return NextResponse.json(
      { message: "Data inserted successfully" },
      { status: 201 }
    );

  } catch (error) {
    console.error("Database error:", error);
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




export async function GET(req) {
  let connection;
  try {
    const { searchParams } = new URL(req.url);
    const Selectuser_id = searchParams.get("Selectuser_id"); 
    connection = await createConnection();
    console.log("Connected to the database");

    let query = "SELECT * FROM userselect ";
    let params = [];

    if (Selectuser_id) {
      query += " WHERE Selectuser_id = ?";
      params.push(Selectuser_id);
    }

    const [rows] = await connection.execute(query, params);
    console.log("Fetched Selected user data");

    return NextResponse.json({ data: rows }, { status: 200 });
  } catch (error) {
    console.error("Database error:", error);
    return NextResponse.json(
      { error: "Failed to fetch data", details: error.message },
      { status: 500 }
    );
  } finally {
    if (connection) {
      await connection.end();
      console.log("Database connection closed");
    }
  }
}
