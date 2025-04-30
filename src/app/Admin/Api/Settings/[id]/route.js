import { NextResponse } from "next/server";
import path from "path";
import fs from "fs";
import { createConnection } from "../../../../../database/sql";

export async function PUT(req) {
  try {
    const formData = await req.formData();

    const id = formData.get("id"); 
    const Address = formData.get("Address");
    const state = formData.get("state");
    const City = formData.get("City");
    const Website = formData.get("Website");
    const Abouttext = formData.get("Abouttext");
    const file = formData.get("logoimage");

    if (!id || !Address || !state || !City || !Website || !Abouttext) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 });
    }

    let imageUrl = null;

    if (file && file.name) {
      const uploadDir = path.join(process.cwd(), "public/uploads");
      if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
      }

      const filename = `logo_${Date.now()}_${file.name.replace(/\s/g, "_")}`;
      const filePath = path.join(uploadDir, filename);
      const buffer = Buffer.from(await file.arrayBuffer());

      fs.writeFileSync(filePath, buffer);
      imageUrl = `/uploads/${filename}`;
    }
    const connection = await createConnection();
    let query = `
      UPDATE matrimony.settings
      SET Address = ?, state = ?, City = ?, Website = ?, Abouttext = ?, 
    `;
    
    const values = [Address, state, City, Website, Abouttext];

    if (imageUrl) {
      query += "logoimage = ?, ";
      values.push(imageUrl);
    }

    query = query.slice(0, -2); 
    query += " WHERE id = ?";

    values.push(id);

    await connection.execute(query, values);
    await connection.end();

    return NextResponse.json(
      { message: "Settings updated successfully", logoimage: imageUrl || "No new image uploaded" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Update error:", error);
    return NextResponse.json(
      { error: "Failed to update settings", details: error.message },
      { status: 500 }
    );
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
        `DELETE FROM settings WHERE id = ?`,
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



  