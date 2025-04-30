import { NextResponse } from "next/server";
import { createConnection } from "../../../../../database/sql";

export async function DELETE(req) {
  let connection;
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { error: "Religion ID is required" },
        { status: 400 }
      );
    }

    connection = await createConnection();
    console.log("Connected to the database");

    const [existing] = await connection.execute(
      "SELECT * FROM religion WHERE id = ?",
      [id]
    );

    if (existing.length === 0) {
      return NextResponse.json(
        { error: "Religion not found" },
        { status: 404 }
      );
    }
    await connection.execute("DELETE FROM religion WHERE id = ?", [id]);

    console.log("Religion deleted successfully");
    return NextResponse.json(
      { message: "Religion deleted successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Database error:", error);
    return NextResponse.json(
      { error: "Failed to delete religion", details: error.message },
      { status: 500 }
    );
  } finally {
    if (connection) {
      await connection.end();
      console.log("Database connection closed");
    }
  }
}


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
      const id = formData.get("id");
      const ReligionName = formData.get("ReligionName");
  
      if (!id || !ReligionName) {
        return NextResponse.json(
          { error: "Both 'id' and 'ReligionName' are required" },
          { status: 400 }
        );
      }
  
      connection = await createConnection();
      console.log("Connected to the database");
  
      const [existing] = await connection.execute(
        "SELECT * FROM religion WHERE ReligionName = ? AND id != ?",
        [ReligionName, id]
      );
  
      if (existing.length > 0) {
        return NextResponse.json(
          { error: "Another religion with the same name already exists" },
          { status: 409 }
        );
      }
  
      // Update the religion
      const [result] = await connection.execute(
        "UPDATE religion SET ReligionName = ? WHERE id = ?",
        [ReligionName, id]
      );
  
      if (result.affectedRows === 0) {
        return NextResponse.json(
          { error: "Religion not found or not updated" },
          { status: 404 }
        );
      }
  
      console.log("Religion updated successfully");
      return NextResponse.json(
        { message: "Religion updated successfully" },
        { status: 200 }
      );
    } catch (error) {
      console.error("Database error:", error);
      return NextResponse.json(
        { error: "Failed to update religion", details: error.message },
        { status: 500 }
      );
    } finally {
      if (connection) {
        await connection.end();
        console.log("Database connection closed");
      }
    }
  }