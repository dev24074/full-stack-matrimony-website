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
      `SELECT COUNT(*) AS currentCount FROM blockeddetails WHERE blocked_user_id = ?`,
      [blocked_user_id]
    );

    const currentCount = rows[0]?.currentCount || 0;

    if (currentCount >= 10) {
      return NextResponse.json(
        { error: "Block limit exceeded. You cannot block more than 10 users." },
        { status: 403 }
      );
    }

    const newBlockCount = currentCount + 1;
    await connection.execute(
      `INSERT INTO blockeddetails 
      (blocked_user_id, blocked_person_user_id, UserStatus, blockcount) 
      VALUES (?, ?, ?, ?)`,
      [blocked_user_id, blocked_person_user_id, UserStatus, newBlockCount]
    );

    console.log("User blocked successfully");
    return NextResponse.json(
      { message: "User blocked successfully", blockcount: newBlockCount },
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
    const blocked_user_id = searchParams.get("blocked_user_id"); 

    connection = await createConnection();
    console.log("Connected to the database");

    let query = "SELECT * FROM blockeddetails";
    let params = [];

    if (blocked_user_id) {
      query += " WHERE blocked_user_id = ?";
      params.push(blocked_user_id);
    }

    const [rows] = await connection.execute(query, params);
    console.log("Fetched blocked user data");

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




export async function DELETE(req) {
  let connection;
  try {
    const { searchParams } = new URL(req.url);
    const blocked_user_id = searchParams.get("blocked_user_id");
    const blocked_person_user_id = searchParams.get("blocked_person_user_id");

    if (!blocked_user_id || !blocked_person_user_id) {
      return NextResponse.json(
        { error: "Missing 'blocked_user_id' or 'blocked_person_user_id' parameter" },
        { status: 400 }
      );
    }

    connection = await createConnection();
    console.log("Connected to the database");

    const [result] = await connection.execute(
      `DELETE FROM blockeddetails WHERE blocked_user_id = ? AND blocked_person_user_id = ?`,
      [blocked_user_id, blocked_person_user_id]
    );

    if (result.affectedRows === 0) {
      return NextResponse.json(
        { error: "No matching blocked record found" },
        { status: 404 }
      );
    }

    console.log(`Unblocked user ${blocked_person_user_id} for ${blocked_user_id}`);
    return NextResponse.json(
      {
        message: "User unblocked successfully",
        unblocked: {
          blocked_user_id,
          blocked_person_user_id
        }
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Database error:", error);
    return NextResponse.json(
      { error: "Failed to delete data", details: error.message },
      { status: 500 }
    );
  } finally {
    if (connection) {
      await connection.end();
      console.log("Database connection closed");
    }
  }
}