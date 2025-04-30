import { NextResponse } from "next/server";
import { createConnection } from "../../../../../../database/sql";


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
  
      // Process form data
      const formData = await req.formData();
      const id = formData.get("id");
      const castName = formData.get("castName");
  
      if (!id || !castName) {
        return NextResponse.json(
          { error: "id and castName are required" },
          { status: 400 }
        );
      }
  
      connection = await createConnection();
      console.log("Connected to the database");
  
      // Check if the cast record exists
      const [existing] = await connection.execute(
        "SELECT * FROM `cast` WHERE id = ?",
        [id]
      );
  
      if (existing.length === 0) {
        return NextResponse.json(
          { error: "Cast not found" },
          { status: 404 }
        );
      }
  
      // Update the castName
      await connection.execute(
        "UPDATE `cast` SET castName = ? WHERE id = ?",
        [castName, id]
      );
  
      console.log("Cast updated successfully");
      return NextResponse.json(
        { message: "Cast updated successfully" },
        { status: 200 }
      );
    } catch (error) {
      console.error("Database error:", error);
      return NextResponse.json(
        { error: "Failed to update cast", details: error.message },
        { status: 500 }
      );
    } finally {
      if (connection) {
        await connection.end();
        console.log("Database connection closed");
      }
    }
  }
  


  export async function DELETE(req) {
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
  
      if (!id) {
        return NextResponse.json(
          { error: "id is required" },
          { status: 400 }
        );
      }
  
      connection = await createConnection();
      console.log("Connected to the database");
      const [existing] = await connection.execute(
        "SELECT * FROM `cast` WHERE id = ?",
        [id]
      );
  
      if (existing.length === 0) {
        return NextResponse.json(
          { error: "Cast not found" },
          { status: 404 }
        );
      }
        await connection.execute(
        "DELETE FROM `cast` WHERE id = ?",
        [id]
      );
  
      console.log("Cast deleted successfully");
      return NextResponse.json(
        { message: "Cast deleted successfully" },
        { status: 200 }
      );
    } catch (error) {
      console.error("Database error:", error);
      return NextResponse.json(
        { error: "Failed to delete cast", details: error.message },
        { status: 500 }
      );
    } finally {
      if (connection) {
        await connection.end();
        console.log("Database connection closed");
      }
    }
  }
  