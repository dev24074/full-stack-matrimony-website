    import { NextResponse } from "next/server";
    import { createConnection } from "../../../../database/sql";
    import crypto from "crypto";
    
import bcrypt from "bcryptjs";

    function generateRandomPassword() {
      return crypto.randomBytes(4).toString("hex"); // 8-character random password
    }
    
    export async function POST(req) {
      let connection;
    
      try {
        const formData = await req.formData();
        const email = formData.get("email");
        const mobile = formData.get("mobile");
        const AdminNumber = formData.get("AdminNumber");
        const choosetherelative = formData.get("choosetherelative");
        const Gender = formData.get("Gender") || "Not Specified";
    
        if (!email || !mobile || !AdminNumber || !choosetherelative) {
          return NextResponse.json(
            { error: "Email, mobile, AdminNumber, and relationship are required" },
            { status: 400 }
          );
        }
    
        const plainPassword = generateRandomPassword();
        const hashedPassword = await bcrypt.hash(plainPassword, 10);
        const Account_Type = "Free";
    
        connection = await createConnection();
        const [lastRecord] = await connection.execute(
          "SELECT Rigsternumber FROM users ORDER BY id DESC LIMIT 1"
        );
    
        let lastNumber = 20000;
        if (lastRecord.length > 0) {
          const lastRig = lastRecord[0].Rigsternumber;
          const digits = parseInt(lastRig.replace("KT", ""), 10);
          lastNumber = digits + 1;
        }
    
        const Rigsternumber = `KT${lastNumber}`;
    
        await connection.execute(
          `INSERT INTO users (email, password, mobile, choosetherelative, Gender, Account_Type, AdminNumber, Rigsternumber, Select_count, Blocked_count) 
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, 10, 10)`,
          [email, hashedPassword, mobile, choosetherelative, Gender, Account_Type, AdminNumber, Rigsternumber]
        );
    
        await connection.end();
        return NextResponse.json(
          {
            message: "User saved successfully",
            email,
            password: plainPassword, // return plain password once
            mobile,
            Gender,
            AdminNumber,
            Account_Type,
            choosetherelative,
            Rigsternumber
          },
          { status: 201 }
        );
      } catch (error) {
        console.error("POST error:", error);
        return NextResponse.json({ error: error.message || "Server error" }, { status: 500 });
      } finally {
        if (connection) await connection.end();
      }
    }

    export async function GET() {
        let connection;
      
        try {
          connection = await createConnection();
          const [users] = await connection.execute("SELECT * FROM users ORDER BY id DESC");
          await connection.end();
      
          return NextResponse.json({ users }, { status: 200 });
      
        } catch (error) {
          console.error("GET error:", error);
          return NextResponse.json({ error: error.message || "Server error" }, { status: 500 });
        } finally {
          if (connection) await connection.end();
        }
      }
