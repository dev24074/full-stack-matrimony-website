import { NextResponse } from "next/server";
import { createConnection } from "../../../../database/sql";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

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
    const email = formData.get("email");
    const password = formData.get("password");
    const mobile = formData.get("mobile");
    const choosetherelative = formData.get("choosetherelative");
    const Gender = formData.get("Gender");
    const adminnmber=formData.get("AdminNumber");
const Account_Type= formData.get("Account_Type");
    if (!email && !mobile) {
      return NextResponse.json(
        { error: "Email or mobile number is required" },
        { status: 400 }
      );
    }
    connection = await createConnection();
    const [lastRecord] = await connection.execute(
      "SELECT Rigsternumber FROM users ORDER BY id DESC LIMIT 1"
    );
    let lastNumber = 100000;
    if (lastRecord.length > 0) {
      const lastRigsternumber = lastRecord[0].Rigsternumber;
      const lastDigits = parseInt(lastRigsternumber.replace("KT", ""), 10);
      lastNumber = lastDigits + 1; 
    }
    const Rigsternumber = `KT${lastNumber}`;

    let Broker_Id = null;
    if (choosetherelative === "broker") {
      Broker_Id = `BR${Math.floor(100000 + Math.random() * 900000)}`; // Generate random Broker_Id
    }

    if (email && password) {
      const [existingUser] = await connection.execute(
        "SELECT id FROM users WHERE email = ?",
        [email]
      );
      if (existingUser.length > 0) {
        await connection.end();
        return NextResponse.json(
          { error: "Email already exists" },
          { status: 400 } 
        );
      }
      const hashedPassword = await bcrypt.hash(password, 10);
      const [result] = await connection.execute(
        `INSERT INTO users (email, password, choosetherelative, mobile, Rigsternumber, Gender, Account_Type, Select_count, Blocked_count, AdminNumber, Broker_Id) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [email, hashedPassword, choosetherelative, mobile, Rigsternumber, Gender, 'Free', 10, 10, adminnmber, Broker_Id]
      );
      const userId = result.insertId; 
      await connection.end();

      const token = jwt.sign({ email, Rigsternumber,userId,Broker_Id }, "your_jwt_secret", { expiresIn: "1h" });
      console.log("Generated JWT for email registration:", token); 
      return NextResponse.json(
        { message: "User registered successfully", id: userId, Rigsternumber, token },
        { status: 201 }
      );
    } else if (mobile) {
      const generatedOTP = Math.floor(100000 + Math.random() * 900000);
      const otpExpiry = new Date(Date.now() + 10 * 60 * 1000);
      const [existingMobile] = await connection.execute(
        "SELECT id FROM users WHERE mobile = ?",
        [mobile]
      );

      if (existingMobile.length > 0) {
        await connection.execute(
          `UPDATE users SET otp = ?, otp_expiry = ? WHERE mobile = ?`,
          [generatedOTP, otpExpiry, mobile]
        );
      } else {
        await connection.execute(
          `INSERT INTO users (mobile, otp, otp_expiry, Rigsternumber, Broker_Id) VALUES (?, ?, ?, ?, ?)`,
          [mobile, generatedOTP, otpExpiry, Rigsternumber, Broker_Id]
        );
      }

      await connection.end();
      const token = jwt.sign({ mobile, Rigsternumber }, "your_jwt_secret", { expiresIn: "1h" });
      console.log("Generated JWT for mobile registration:", token); // Log the JWT
      return NextResponse.json(
        { message: "OTP sent successfully", otp: generatedOTP, Rigsternumber, token },
        { status: 200 }
      );
    }
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: error.message || "Failed to process request" },
      { status: 500 }
    );

  } finally {
    if (connection) {
      await connection.end();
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
      "SELECT id, Rigsternumber, email, Gender, Account_Type FROM users WHERE id = ?",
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
      { id: user[0].id, Rigsternumber: user[0].Rigsternumber, email: user[0].email, Gender: user[0].Gender, Account_Type: user[0].Account_Type },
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