import { NextResponse } from "next/server";
import { createConnection } from "../../../database/sql";
import fs from "fs";
import path from "path";

export const config = {
  api: {
    bodyParser: false, 
  },
};

export async function POST(req) {
  try {
    const formData = await req.formData();
    console.log("FormData entries:", Array.from(formData.entries()));
    const Rigsternumber = formData.get("Rigsternumber");
    const about_me = formData.get("about_me");
    console.log("Received fields:", { Rigsternumber, about_me });
    if (!Rigsternumber) {
      return NextResponse.json(
        { error: "Rigsternumber is required" },
        { status: 400 }
      );
    }
    let imageUrls = [];
    for (const [key, file] of formData.entries()) {
      if (key === "file" && file.name) {
        console.log("Processing file:", file.name);

        const uploadDir = path.join(process.cwd(), "public/uploads");
        if (!fs.existsSync(uploadDir)) {
          fs.mkdirSync(uploadDir, { recursive: true });
        }
        const filename = `${Date.now()}_${file.name.replace(/\s/g, "_")}`;
        const filePath = path.join(uploadDir, filename);

        try {
          const buffer = Buffer.from(await file.arrayBuffer());
          fs.writeFileSync(filePath, buffer);
          imageUrls.push(`/uploads/${filename}`);
          console.log("File saved at:", filePath);
        } catch (err) {
          console.error("Error writing file:", err);
        }
      }
    }

    console.log("Saved images:", imageUrls);

    if (imageUrls.length === 0) {
      return NextResponse.json(
        { error: "No images were uploaded." },
        { status: 400 }
      );
    }
    const imageUrlsJson = JSON.stringify(imageUrls);

    const connection = await createConnection();
    await connection.execute(
      `INSERT INTO user_additional_details (Rigsternumber, about_me, image_url) 
       VALUES (?, ?, ?);`,
      [Rigsternumber, about_me, imageUrlsJson]
    );

    await connection.end();

    return NextResponse.json(
      { message: "Data inserted successfully", imageUrls },
      { status: 201 }
    );
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json(
      { error: "Failed to upload images", details: error.message },
      { status: 500 }
    );
  }
}
