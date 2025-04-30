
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
    const Rigsternumber = formData.get("Rigsternumber");
    const contact_person_name = formData.get("contact_person_name");
    const convenient_name = formData.get("convenient_name");
    const convenient_time = formData.get("convenient_time");
    const contact_number = formData.get("contact_number");
    const street = formData.get("street");
    const city = formData.get("city");
    const country = formData.get("country");
    const pincode = formData.get("pincode");

    if (!Rigsternumber) {
      return NextResponse.json({ error: "Rigsternumber is required" }, { status: 400 });
    }
    connection = await createConnection();
    console.log("Connected to the database");
    await connection.execute(
      `INSERT INTO contact_information 
      (Rigsternumber,contact_person_name,convenient_time,convenient_name,contact_number,street,city,country,pincode ) 
      VALUES (?,?,?,?,?,?,?,?,?)`,
      [Rigsternumber,contact_person_name,convenient_time,convenient_name,contact_number,street,city,country,pincode]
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

