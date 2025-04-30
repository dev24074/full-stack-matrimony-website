import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { createConnection } from "../../../../../database/sql";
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
    const userId = formData.get("userId");
    const email = formData.get("email");
    const mobile = formData.get("mobile");
    const password = formData.get("password");
    const choosetherelative = formData.get("choosetherelative");

    if (!userId) {
      return NextResponse.json(
        { error: "User ID is required" },
        { status: 400 }
      );
    }

    connection = await createConnection();
    const [existingUser] = await connection.execute(
      "SELECT id FROM users WHERE id = ?",
      [userId]
    );

    if (existingUser.length === 0) {
      await connection.end();
      return NextResponse.json(
        { error: "User not found" },
        { status: 404 }
      );
    }
    if (email) {
      const [existingEmail] = await connection.execute(
        "SELECT id FROM users WHERE email = ? AND id != ?",
        [email, userId]
      );

      if (existingEmail.length > 0) {
        await connection.end();
        return NextResponse.json(
          { error: "Email already in use" },
          { status: 400 }
        );
      }
    }
    if (mobile) {
      const [existingMobile] = await connection.execute(
        "SELECT id FROM users WHERE mobile = ? AND id != ?",
        [mobile, userId]
      );

      if (existingMobile.length > 0) {
        await connection.end();
        return NextResponse.json(
          { error: "Mobile number already in use" },
          { status: 400 }
        );
      }
    }
    let updateFields = [];
    let updateValues = [];

    if (email) {
      updateFields.push("email = ?");
      updateValues.push(email);
    }

    if (choosetherelative) {
        updateFields.push("choosetherelative = ?");
        updateValues.push(choosetherelative);
      }
  

    if (mobile) {
      updateFields.push("mobile = ?");
      updateValues.push(mobile);
    }

    if (password) {
      const hashedPassword = await bcrypt.hash(password, 10);
      updateFields.push("password = ?");
      updateValues.push(hashedPassword);
    }

    if (updateFields.length === 0) {
      await connection.end();
      return NextResponse.json(
        { error: "No fields to update" },
        { status: 400 }
      );
    }
    updateValues.push(userId); 
    await connection.execute(
      `UPDATE users SET ${updateFields.join(", ")} WHERE id = ?`,
      updateValues
    );
    await connection.end();
    return NextResponse.json(
      { message: "User details updated successfully" },
      { status: 200 }
    );

  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: error.message || "Failed to update user" },
      { status: 500 }
    );
  } finally {
    if (connection) {
      await connection.end();
    }
  }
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
        `DELETE FROM users WHERE id = ?`,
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

export async function GET(req) {
  let connection;

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { error: "User ID is required" },
        { status: 400 }
      );
    }

    connection = await createConnection();
    const [user] = await connection.execute(
      "SELECT Rigsternumber FROM users WHERE id = ?",
      [id]
    );

    await connection.end();

    if (user.length === 0) {
      return NextResponse.json(
        { error: "User not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { Rigsternumber: user[0].Rigsternumber },
      { status: 200 }
    );
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: error.message || "Failed to retrieve Rigsternumber" },
      { status: 500 }
    );
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}
  
















