import { NextResponse } from "next/server";
import { createConnection } from "../../../../../database/sql";
import fs from "fs";
import path from "path";

export const config = {
  api: {
    bodyParser: false,
  },
};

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
    const Rigsternumber = formData.get("Rigsternumber");
    const about_me = formData.get("about_me");

    if (!Rigsternumber) {
      return NextResponse.json({ error: "Rigsternumber is required" }, { status: 400 });
    }

    const imageUrls = [];
    for (const [key, value] of formData.entries()) {
      if (value instanceof File && value.name) {
        const buffer = Buffer.from(await value.arrayBuffer());
        const uploadDir = path.join(process.cwd(), "public/uploads");
        if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

        const filename = `${Date.now()}_${value.name.replace(/\s/g, "_")}`;
        const filepath = path.join(uploadDir, filename);

        fs.writeFileSync(filepath, buffer);
        imageUrls.push(`/uploads/${filename}`);
      }
    }

    connection = await createConnection();
    await connection.execute(
      `INSERT INTO user_basic_details (register_number, about_me, image_url) VALUES (?, ?, ?)`,
      [Rigsternumber, about_me, JSON.stringify(imageUrls)]
    );

    return NextResponse.json({ message: "Data inserted successfully", imageUrls }, { status: 201 });
  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json(
      { error: "Failed to insert data", details: error.message },
      { status: 500 }
    );
  } finally {
    if (connection) await connection.end();
  }
}
