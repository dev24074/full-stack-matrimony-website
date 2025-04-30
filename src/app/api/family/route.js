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
    const familystatus = formData.get("familystatus");
    const familyvalue = formData.get("familyvalue");
    const familytype = formData.get("familytype");
    const fathername = formData.get("fathername");
    const mothername = formData.get("mothername");
    const occupation = formData.get("occupation");
    const sibling = formData.get("sibling");
    const siblingmaragedetails = formData.get("siblingmaragedetails");
    if (!Rigsternumber) {
      return NextResponse.json({ error: "Rigsternumber is required" }, { status: 400 });
    }
    connection = await createConnection();
    console.log("Connected to the database");
    await connection.execute(
      `INSERT INTO family_information 
      (Rigsternumber,familystatus,familyvalue,familytype,fathername,mothername,occupation,sibling,siblingmaragedetails) 
      VALUES (?,?,?,?,?,?,?,?,?)`,
      [Rigsternumber,familystatus,familyvalue,familytype,fathername,mothername,occupation,sibling,siblingmaragedetails]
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

