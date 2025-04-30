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
  
      const formData = await req.formData();
      const id = formData.get("id");
      const subcastName = formData.get("subcastName");
      const cast_id = formData.get("cast_id");
  
      if (!id || !subcastName || !cast_id) {
        return NextResponse.json(
          { error: "id, subcastName, and cast_id are required" },
          { status: 400 }
        );
      }
  
      connection = await createConnection();
      console.log("Connected to the database");
      const [existing] = await connection.execute(
        "SELECT * FROM subcast WHERE id = ?",
        [id]
      );
  
      if (existing.length === 0) {
        return NextResponse.json(
          { error: "Subcast not found" },
          { status: 404 }
        );
      }
        const [duplicate] = await connection.execute(
        "SELECT * FROM subcast WHERE subcastName = ? AND cast_id = ? AND id != ?",
        [subcastName, cast_id, id]
      );
  
      if (duplicate.length > 0) {
        return NextResponse.json(
          { error: "Another subcast with this name already exists under the same cast" },
          { status: 409 }
        );
      }
  
      await connection.execute(
        "UPDATE subcast SET subcastName = ?, cast_id = ? WHERE id = ?",
        [subcastName, cast_id, id]
      );
  
      console.log("Subcast updated successfully");
      return NextResponse.json(
        { message: "Subcast updated successfully" },
        { status: 200 }
      );
    } catch (error) {
      console.error("Database error:", error);
      return NextResponse.json(
        { error: "Failed to update subcast", details: error.message },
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
        "SELECT * FROM `subcast` WHERE id = ?",
        [id]
      );
  
      if (existing.length === 0) {
        return NextResponse.json(
          { error: "Cast not found" },
          { status: 404 }
        );
      }
        await connection.execute(
        "DELETE FROM `subcast` WHERE id = ?",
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
  