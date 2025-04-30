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
  
      const blocked_user_id = formData.get("blocked_user_id");
      const blocked_person_user_id = formData.get("blocked_person_user_id");
      const UserStatus = formData.get("UserStatus");
  
      if (!blocked_user_id || !blocked_person_user_id || !UserStatus) {
        return NextResponse.json(
          { error: "All fields (blocked_user_id, blocked_person_user_id, UserStatus) are required" },
          { status: 400 }
        );
      }
  
      connection = await createConnection();
      console.log("Connected to the database");
  
      const [rows] = await connection.execute(
        `UPDATE blockeddetails 
         SET UserStatus = ? 
         WHERE blocked_user_id = ? AND blocked_person_user_id = ?`,
        [UserStatus, blocked_user_id, blocked_person_user_id]
      );
  
      if (rows.affectedRows === 0) {
        return NextResponse.json(
          { error: "No matching record found to update" },
          { status: 404 }
        );
      }
  
      console.log("Status updated successfully");
      return NextResponse.json(
        { message: "Status updated successfully" },
        { status: 200 }
      );
    } catch (error) {
      console.error("Database error:", error);
      return NextResponse.json(
        { error: "Failed to update status", details: error.message },
        { status: 500 }
      );
    } finally {
      if (connection) {
        await connection.end();
        console.log("Database connection closed");
      }
    }
}
