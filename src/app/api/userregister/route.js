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
    console.log("Received form data:");
    for (const pair of formData.entries()) {
      console.log(pair[0], ":", pair[1]);
    }
    const register_number = formData.get("register_number");
    const date_of_birth = formatDate(formData.get("date_of_birth")); 
    const marital_status = formData.get("marital_status");
    const height = formData.get("height");
    const age = formData.get("age");
    const children_count = formData.get("children_count");
    const children_type = formData.get("children_type");
    const mother_language = formData.get("mother_language");
    const physical_status = formData.get("physical_status");
    const body_type = formData.get("body_type");
    const complexion = formData.get("complexion");
    const physical_reason = formData.get("physical_reason");
    if (!register_number) {
      return NextResponse.json({ error: "user_id is required" }, { status: 400 });
    }
    connection = await createConnection();
    console.log("Connected to the database");
    await connection.execute(
      `INSERT INTO user_basic_details 
      (register_number, date_of_birth, marital_status, height, age, children_count, children_type, mother_language, physical_status, body_type, complexion,physical_reason) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?,?,?)`,
      [register_number, date_of_birth, marital_status, height, age, children_count, children_type, mother_language, physical_status, body_type, complexion,physical_reason]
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
function formatDate(dateString) {
  if (!dateString) return null;
  const parts = dateString.split("-");
  if (parts.length === 3) {
    return `${parts[2]}-${parts[1]}-${parts[0]}`; 
 }
  return dateString; 
}
