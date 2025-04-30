import { NextResponse } from "next/server";
import { createConnection } from "../../../../database/sql";
export async function GET(req) {
  let connection;
  try {
    connection = await createConnection();
    const [result] = await connection.execute(
      `SELECT * FROM matrimony.adminuseregister;`
    );
    if (result.length === 0) {
      return NextResponse.json(
        { error: "No users found" },
        { status: 404 }
      );
    }
    const filteredResult = result.map(user => ({
      id: user.id,
      name: user.name,
      role:user.AdminUserype,
      password:user.password,
      email: user.email,
      mobilenumber:user.number,
      userstatus:user.useraccounttype,
      registernumber:user.userLoginId,
    }));
    return NextResponse.json(
      { data: filteredResult },
      { status: 200 }
    );
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: error.message || "Failed to retrieve user data" },
      { status: 500 }
    );
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}


export async function POST(req) {
  let connection;
  try {
    const { name, email, password, AdminUserype,number } = await req.json();
    if (!name || !email || !password || !AdminUserype ||!number) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    connection = await createConnection();
    const [rows] = await connection.execute(
      "SELECT COUNT(*) as total FROM matrimony.adminuseregister"
    );
    const randomNumber = Math.floor(100000 + Math.random() * 900000); // Generates a 6-digit number
    const userLoginId = `MT${randomNumber}`;
    

    const query = `
      INSERT INTO matrimony.adminuseregister 
      (name, email, password, AdminUserype, created_at, useraccounttype, userLoginId,number)
      VALUES (?, ?, ?, ?, NOW(), 'Active', ?,?);
    `;
    const [result] = await connection.execute(query, [
      name,
      email,
      password,
      AdminUserype,
      userLoginId,
      number,
    ]);

    return NextResponse.json(
      { message: "User created successfully", userId: result.insertId, userLoginId },
      { status: 201 }
    );
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: error.message || "Failed to create user" },
      { status: 500 }
    );
  } finally {
    if (connection) await connection.end();
  }
}


