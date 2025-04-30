import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { createConnection } from "../../../../database/sql";
import jwt from "jsonwebtoken";

const JWT_SECRET = "your_secret_key";

export async function POST(req) {
  let connection;
  try {
    const contentType = req.headers.get("content-type") || "";
    if (!contentType.includes("application/json")) {
      return NextResponse.json(
        { error: "Invalid content type. Expected JSON" },
        { status: 400 }
      );
    }

    const { email, password, mobile, otp } = await req.json();
    if (!email && !mobile) {
      return NextResponse.json(
        { error: "Email or mobile number is required" },
        { status: 400 }
      );
    }

    connection = await createConnection();

    if (email && password) {
      const [user] = await connection.execute(
        "SELECT id, password FROM users WHERE email = ?",
        [email]
      );

      if (user.length === 0) {
        await connection.end();
        return NextResponse.json({ error: "Invalid email or password" }, { status: 400 });
      }

      const validPassword = await bcrypt.compare(password, user[0].password);
      if (!validPassword) {
        await connection.end();
        return NextResponse.json({ error: "Invalid email or password" }, { status: 400 });
      }

      const token = jwt.sign({ userId: user[0].id }, JWT_SECRET, { expiresIn: "1h" });

      await connection.end();
      return NextResponse.json(
        { message: "Login successful", userId: user[0].id, token, choosetherelative: true },
        { status: 200 }
      );
    }

    if (mobile && otp) {
      const [user] = await connection.execute(
        "SELECT id, otp, otp_expiry FROM users WHERE mobile = ?",
        [mobile]
      );

      if (user.length === 0) {
        await connection.end();
        return NextResponse.json({ error: "Mobile number not registered" }, { status: 400 });
      }

      const { id, otp: storedOtp, otp_expiry } = user[0];

      if (!storedOtp || storedOtp !== otp) {
        await connection.end();
        return NextResponse.json({ error: "Invalid OTP" }, { status: 400 });
      }

      const otpValidTime = new Date(otp_expiry).getTime();
      if (Date.now() > otpValidTime) {
        await connection.end();
        return NextResponse.json({ error: "OTP expired" }, { status: 400 });
      }

      await connection.execute(`UPDATE users SET otp = NULL, otp_expiry = NULL WHERE id = ?`, [id]);

      const token = jwt.sign({ userId: id }, JWT_SECRET, { expiresIn: "1h" });

      await connection.end();
      return NextResponse.json(
        { message: "OTP verification successful", userId: id, token, choosetherelative: true },
        { status: 200 } 
      );
    }

    return NextResponse.json({ error: "Invalid credentials" }, { status: 400 });

  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: error.message || "Internal Server Error" }, { status: 500 });
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}
