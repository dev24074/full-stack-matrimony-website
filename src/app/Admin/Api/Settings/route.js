import { NextResponse } from "next/server";
import { createConnection } from "../../../../database/sql";
import path from "path";
import fs from "fs";

export async function GET(req) {
    let connection;
    try {
      connection = await createConnection();
      const [result] = await connection.execute(
        `SELECT * FROM matrimony.settings;`
      );
  
      if (result.length === 0) {
        return NextResponse.json(
          { error: "No settings found" },
          { status: 404 }
        );
      }
  
      return NextResponse.json({ data: result }, { status: 200 });
    } catch (error) {
      console.error(error);
      return NextResponse.json(
        { error: error.message || "Failed to retrieve settings" },
        { status: 500 }
      );
    } finally {
      if (connection) await connection.end();
    }
  }


  export async function POST(req) {
    try {
      const formData = await req.formData();
  
      const Address = formData.get("Address");
      const state = formData.get("state");
      const City = formData.get("City");
      const Website = formData.get("Website");
      const Abouttext = formData.get("Abouttext");
      const file = formData.get("logoimage");
  
      if (!Address || !state || !City || !Website || !Abouttext || !file || !file.name) {
        return NextResponse.json({ error: "All fields including logoimage are required" }, { status: 400 });
      }
  
      const uploadDir = path.join(process.cwd(), "public/uploads");
      if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
      }
  
      const filename = `logo_${Date.now()}_${file.name.replace(/\s/g, "_")}`;
      const filePath = path.join(uploadDir, filename);
      const buffer = Buffer.from(await file.arrayBuffer());
  
      fs.writeFileSync(filePath, buffer);
      const imageUrl = `/uploads/${filename}`;
  
      const connection = await createConnection();
      await connection.execute(
        `INSERT INTO matrimony.settings (logoimage, Address, state, City, Website, Abouttext) VALUES (?, ?, ?, ?, ?, ?)`,
        [imageUrl, Address, state, City, Website, Abouttext]
      );
      await connection.end();
  
      return NextResponse.json(
        { message: "Settings saved successfully", logoimage: imageUrl },
        { status: 201 }
      );
    } catch (error) {
      console.error("Upload error:", error);
      return NextResponse.json(
        { error: "Failed to upload settings", details: error.message },
        { status: 500 }
      );
    }
  }