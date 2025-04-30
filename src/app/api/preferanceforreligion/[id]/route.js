import { NextResponse } from "next/server";
import { createConnection } from "../../../../database/sql";

export async function PUT(req) {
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
    console.log("Received form data:");
    for (const pair of formData.entries()) {
      console.log(pair[0], ":", pair[1]);
    }

    const id = formData.get("id");
    const Rigsternumber = formData.get("Rigsternumber");
    let preferencereligion = formData.get("preferencereligion");
    let preferencecast = formData.get("preferencecast");
    let preferencesubcast = formData.get("preferencesubcast");
    let preferencemothertongue = formData.get("preferencemothertongue");
    let preferencesatrt = formData.get("preferencesatrt");
    let preferencerassi = formData.get("preferencerassi");
    let preferencedosham = formData.get("preferencedosham");
    let preferencetime = formData.get("preferencetime");

    if (!id) {
      return NextResponse.json(
        { error: "Rigsternumber is required for updating" },
        { status: 400 }
      );
    }

    const parseJSON = (value) => {
      try {
        return JSON.stringify(JSON.parse(value));
      } catch {
        return JSON.stringify(value);
      }
    };

    preferencereligion = parseJSON(preferencereligion);
    preferencecast = parseJSON(preferencecast);
    preferencesubcast = parseJSON(preferencesubcast);
    preferencemothertongue = parseJSON(preferencemothertongue);
    preferencesatrt = parseJSON(preferencesatrt);
    preferencerassi = parseJSON(preferencerassi);
    preferencedosham = parseJSON(preferencedosham);
    preferencetime = parseJSON(preferencetime);

    connection = await createConnection();
    console.log("Connected to the database");

    const [rows] = await connection.execute(
        `UPDATE preferencesrelgoud SET 
        preferencereligion = ?, 
        preferencecast = ?, 
        preferencesubcast = ?, 
        preferencemothertongue = ?, 
        preferencesatrt = ?, 
        preferencerassi = ?, 
        preferencedosham = ?, 
        Rigsternumber = ?, 
        preferencetime = ? 
        WHERE id = ?`,
        [
          preferencereligion,
          preferencecast,
          preferencesubcast,
          preferencemothertongue,
          preferencesatrt,
          preferencerassi,
          preferencedosham,
          Rigsternumber,
          preferencetime,
          id
        ]
      );
      

    if (rows.affectedRows === 0) {
      return NextResponse.json(
        { error: "No record found with the given Rigsternumber" },
        { status: 404 }
      );
    }

    console.log("Data updated successfully");
    return NextResponse.json(
      { message: "Data updated successfully" },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to update data", details: error.message },
      { status: 500 }
    );
  } finally {
    if (connection) {
      await connection.end();
      console.log("Database connection closed");
    }
  }
}
