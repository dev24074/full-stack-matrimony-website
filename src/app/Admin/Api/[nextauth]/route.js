import { NextResponse } from "next/server";
import { createConnection } from "../../../../database/sql";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

export async function POST(req) {
  let connection;

  try {
    let body;
    try {
      body = await req.json();
    } catch (jsonError) {
      console.error("Invalid JSON format:", jsonError.message);
      return NextResponse.json(
        { error: "Invalid JSON format in request body" },
        { status: 400 }
      );
    }

    const { email, userLoginId, password, AdminUserype } = body;

    const loginIdentifier = email || userLoginId;

    if (!loginIdentifier || !password || !AdminUserype) {
      console.error("Missing required fields: email/userLoginId, password, or AdminUserype.");
      return NextResponse.json(
        { error: "Email or userLoginId, password, and AdminUserype are required" },
        { status: 400 }
      );
    }

    connection = await createConnection();

    const [rows] = await connection.execute(
      `SELECT * FROM adminuseregister 
       WHERE (email = ? OR userLoginId = ?) AND AdminUserype = ?
       LIMIT 1;`,
      [loginIdentifier, loginIdentifier, AdminUserype]
    );

    if (rows.length === 0) {
      console.error("Invalid credentials or AdminUserype.");
      return NextResponse.json(
        { error: "Invalid email/userLoginId or password" },
        { status: 401 }
      );
    }

    const user = rows[0];

    if (!user.password) {
      console.error("Password not set for this user.");
      return NextResponse.json(
        { error: "Password not set for this user" },
        { status: 500 }
      );
    }

    if ((user.useraccounttype || '').toLowerCase() !== 'active') {
      console.error("Account is Inactive.");
      return NextResponse.json(
        { error: "Your account is inactive. Please contact support." },
        { status: 403 }
      );
    }

    let isMatch;
    if (user.password.startsWith("$2")) {
      isMatch = await bcrypt.compare(password, user.password);
    } else {
      console.warn(
        "Using plain text password check — this is insecure and should be fixed in the registration flow!"
      );
      isMatch = password === user.password;
    }

    if (!isMatch) {
      console.error("Password mismatch.");
      return NextResponse.json(
        { error: "Invalid email/userLoginId or password" },
        { status: 401 }
      );
    }

    const secret = process.env.NEXTAUTH_SECRET || "fallbacksecret";
    if (secret === "fallbacksecret") {
      console.error(
        "NEXTAUTH_SECRET is not set. Using fallback secret — this is insecure and should be fixed in production!"
      );
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.AdminUserype },
      secret,
      { expiresIn: "8h" }
    );

    return NextResponse.json({
      message: "Login successful",
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        AdminUserype: user.AdminUserype,
      },
    });

  } catch (error) {
    console.error("Login error:", error.message);
    return NextResponse.json(
      { error: "Internal server error. Please try again later." },
      { status: 500 }
    );
  } finally {
    if (connection) await connection.end();
  }
}
