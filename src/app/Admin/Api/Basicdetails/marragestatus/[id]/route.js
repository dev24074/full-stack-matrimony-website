import { NextResponse } from "next/server";
import { createConnection } from "../../../../../../database/sql";


// Table: marragestatus
// Columns:
// id int AI PK 
// Marragestatus varchar(255)

export async function PUT(req) {
    let connection;
    try {
      const contentType = req.headers.get("content-type") || "";
      if (!contentType.includes("application/json")) {
        return NextResponse.json({ error: "Expected JSON" }, { status: 400 });
      }
  
      const { id, Marragestatus } = await req.json();
  
      if (!id || !Marragestatus) {
        return NextResponse.json({ error: "id and Marragestatus are required" }, { status: 400 });
      }
  
      connection = await createConnection();
  
      const [result] = await connection.execute(
        "UPDATE marragestatus SET Marragestatus = ? WHERE id = ?",
        [Marragestatus, id]
      );
  
      if (result.affectedRows === 0) {
        return NextResponse.json({ error: "Marragestatus not found" }, { status: 404 });
      }
  
      return NextResponse.json({ message: "Marragestatus updated successfully" }, { status: 200 });
    } catch (error) {
      return NextResponse.json({ error: "Update failed", details: error.message }, { status: 500 });
    } finally {
      if (connection) await connection.end();
    }
  }



  export async function DELETE(req) {
    let connection;
    try {
      const { id } = await req.json();
        if (!id) {
        return NextResponse.json({ error: "Marragestatus ID is required" }, { status: 400 });
      }
        connection = await createConnection();
        const [result] = await connection.execute("DELETE FROM marragestatus WHERE id = ?", [id]);
        if (result.affectedRows === 0) {
        return NextResponse.json({ error: "Marragestatus not found" }, { status: 404 });
      }
        return NextResponse.json({ message: "Marragestatus deleted successfully" }, { status: 200 });
    } catch (error) {
      return NextResponse.json({ error: "Delete failed", details: error.message }, { status: 500 });
    } finally {
      if (connection) await connection.end();
    }
  }