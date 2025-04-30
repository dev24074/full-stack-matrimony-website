import { NextResponse } from "next/server";
import { createConnection } from "../../../../../database/sql";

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
      `DELETE FROM adminuseregister WHERE id = ?`,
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

  

export async function PUT(req) {
  let connection;

  try {
    const data = await req.json();
    const { id } = data;

    if (!id) {
      return NextResponse.json(
        { error: "User ID is required" },
        { status: 400 }
      );
    }
    const fields = [];
    const values = [];

    if (data.name) {
      fields.push("name = ?");
      values.push(data.name);
    }
    if (data.email) {
      fields.push("email = ?");
      values.push(data.email);
    }
    if (data.number) {
      fields.push("number = ?");
      values.push(data.number);
    }
    if (data.password) {
      fields.push("password = ?");
      values.push(data.password);
    }

    if (data.AdminUserype) {
      fields.push("AdminUserype = ?");
      values.push(data.AdminUserype);
    }

    if (data.useraccounttype) {
      fields.push("useraccounttype = ?");
      values.push(data.useraccounttype);
    }

    if (fields.length === 0) {
      return NextResponse.json(
        { error: "At least one field must be provided to update" },
        { status: 400 }
      );
    }

    connection = await createConnection();

    const [result] = await connection.execute(
      `UPDATE matrimony.adminuseregister SET ${fields.join(", ")} WHERE id = ?`,
      [...values, id]
    );

    if (result.affectedRows === 0) {
      return NextResponse.json(
        { error: "No user found with the given ID" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { message: "Data updated successfully" },
      { status: 200 }
    );

  } catch (error) {
    console.error("UPDATE Error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to update data" },
      { status: 500 }
    );
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}