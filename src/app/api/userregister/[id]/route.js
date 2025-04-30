import { NextResponse } from "next/server";
import { createConnection } from "../../../../database/sql";

export async function PUT(req) {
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

    const id = formData.get("id");
    const register_number = formData.get("register_number");
    const date_of_birth = formData.get("date_of_birth") ? formatDate(formData.get("date_of_birth")) : null;
    const marital_status = formData.get("marital_status") || null;
    const height = formData.get("height") ? parseFloat(formData.get("height")) : null;
    const age = formData.get("age") ? parseInt(formData.get("age"), 10) : null;
    const children_count = formData.get("children_count") ? parseInt(formData.get("children_count"), 10) : null;
    const children_type = formData.get("children_type") || null;
    const mother_language = formData.get("mother_language") || null;
    const physical_status = formData.get("physical_status") || null;
    const body_type = formData.get("body_type") || null;
    const complexion = formData.get("complexion") || null;

    if (!id) {
      return NextResponse.json({ error: "id is required" }, { status: 400 });
    }

    if (!register_number) {
      return NextResponse.json({ error: "register_number is required" }, { status: 400 });
    }

    connection = await createConnection();
    console.log("Connected to the database");

    const [result] = await connection.execute(
      `UPDATE user_basic_details 
      SET register_number=?, date_of_birth=?, marital_status=?, height=?, age=?, children_count=?, 
          children_type=?, complexion=?, mother_language=?, physical_status=?,body_type=?
      WHERE id=?`,
      [register_number, date_of_birth, marital_status, height, age, children_count, children_type, complexion, mother_language, physical_status, id,body_type]
    );

    if (result.affectedRows === 0) {
      return NextResponse.json(
        { error: "No record found to update or data is the same" },
        { status: 404 }
      );
    }

    return NextResponse.json({ message: "Record updated successfully" }, { status: 200 });

  } catch (error) {
    console.error("Error updating user_basic_details:", error);
    return NextResponse.json(
      { error: "Failed to update data", details: error.message },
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
  if (parts.length !== 3) return dateString; 
  return `${parts[2]}-${parts[1]}-${parts[0]}`;
}






export async function DELETE(req) {
  let connection;
  try {
   
    const url = new URL(req.url);
    const id = url.searchParams.get("id"); 

    if (!id) {
      return NextResponse.json(
        { error: "'id' is required to delete the record" },
        { status: 400 }
      );
    }

  
    connection = await createConnection();
    console.log("Connected to the database");
    const result = await connection.execute(
      `DELETE FROM user_basic_details WHERE id = ?`,
      [id]
    );

    if (result.affectedRows === 0) {
      return NextResponse.json(
        { error: `No record found with id ${id}` },
        { status: 404 }
      );
    }

    console.log("Data deleted successfully");
    return NextResponse.json(
      { message: "Data deleted successfully" },
      { status: 200 }
    );

  } catch (error) {
    console.error("DELETE Error:", error);
    console.error("Error Stack:", error.stack);
    return NextResponse.json(
      {
        error: error.message || "Failed to delete data",
        stack: error.stack || "No stack trace available"
      },
      { status: 500 }
    );

  } finally {
    if (connection) {
      await connection.end();
      console.log("Database connection closed");
    }
  }
}

