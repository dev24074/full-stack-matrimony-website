import { NextResponse } from "next/server";
import { createConnection } from "../../../../database/sql";
import fs from "fs";
import path from "path";

export const config = {
  api: {
    bodyParser: false,
  },
};

export async function PUT(req) {
  try {
    const formData = await req.formData();
    console.log("FormData entries:", Array.from(formData.entries()));

    const id = formData.get("id");
    const Rigsternumber = formData.get("Rigsternumber");
    const about_me = formData.get("about_me");

    if (!id) {
      return NextResponse.json({ error: "ID is required" }, { status: 400 });
    }

    const connection = await createConnection();
    const [rows] = await connection.execute("SELECT * FROM aboutmedetails WHERE id = ?", [id]);

    if (rows.length === 0) {
      return NextResponse.json({ error: "Record not found" }, { status: 404 });
    }

    let existingImages = [];
    const imageUrl = rows[0].image_url;

    if (imageUrl) {
      try {
        existingImages = JSON.parse(imageUrl);
        if (!Array.isArray(existingImages)) {
          existingImages = [imageUrl];
        }
      } catch (e) {
        existingImages = [];
      }
    }

    let newImageUrls = [];
    for (const [key, file] of formData.entries()) {
      if (key === "file" && file instanceof File) {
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
          newImageUrls.push(`/uploads/${filename}`);
        } catch (err) {
          console.error("Error writing file:", err);
        }
      }
    }

    console.log("New Image URLs:", newImageUrls);
    if (newImageUrls.length > 0) {
      for (const oldImage of existingImages) {
        const oldImagePath = path.join(process.cwd(), "public", oldImage);
        if (fs.existsSync(oldImagePath)) {
          try {
            fs.unlinkSync(oldImagePath);
            console.log("Deleted old image:", oldImagePath);
          } catch (err) {
            console.error("Error deleting old image:", err);
          }
        }
      }
    }

    const finalImageUrls = newImageUrls.length > 0 ? newImageUrls : existingImages;
    console.log("Final Image URLs to be stored in DB:", JSON.stringify(finalImageUrls));

    const finalRigsternumber = Rigsternumber ?? "";
    const finalAboutMe = about_me ?? "";

    const [updateResult] = await connection.execute(
      `UPDATE aboutmedetails SET Rigsternumber = ?, about_me = ?, image_url = ? WHERE id = ?`,
      [finalRigsternumber, finalAboutMe, JSON.stringify(finalImageUrls), id]
    );

    console.log("Update Result:", updateResult);

    await connection.end();

    return NextResponse.json(
      { message: "Data updated successfully", imageUrls: finalImageUrls },
      { status: 200 }
    );
  } catch (error) {
    console.error("Database update error:", error);
    return NextResponse.json(
      { error: "Failed to update data", details: error.message },
      { status: 500 }
    );
  }
}
