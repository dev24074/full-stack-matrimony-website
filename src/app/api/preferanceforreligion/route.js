import { NextResponse } from "next/server";
import { createConnection } from "../../../database/sql";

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
    console.log("Received form data:");
    for (const pair of formData.entries()) {
      console.log(pair[0], ":", pair[1]);
    }

    const Rigsternumber = formData.get("Rigsternumber");
    let preferencereligion = formData.get("preferencereligion");
    let preferencecast = formData.get("preferencecast");
    let preferencesubcast = formData.get("preferencesubcast");
    let preferencemothertongue = formData.get("preferencemothertongue");
    let preferencesatrt = formData.get("preferencesatrt");
    let preferencerassi = formData.get("preferencerassi");
    let preferencedosham = formData.get("preferencedosham");
    let preferencetime = formData.get("preferencetime");
    let doshamname = formData.get("doshamname");

    if (!Rigsternumber) {
      return NextResponse.json(
        { error: "Rigsternumber is required" },
        { status: 400 }
      );
    }
    const parseJSON = (value) => {
      try {
        if (!value || value === "") return "[]";
         const parsed = JSON.parse(value);
        return JSON.stringify(parsed);
      } catch {
        return JSON.stringify([value]);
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
    doshamname = parseJSON(doshamname);

    connection = await createConnection();
    console.log("Connected to the database");

    await connection.execute(
      `INSERT INTO preferencesrelgoud 
      (Rigsternumber, preferencereligion, preferencecast, preferencesubcast, preferencemothertongue, preferencesatrt, preferencerassi, preferencedosham, preferencetime) 
      VALUES (?,?,?,?,?,?,?,?,?)`,
      [Rigsternumber, preferencereligion, preferencecast, preferencesubcast, preferencemothertongue, preferencesatrt, preferencerassi, preferencedosham, preferencetime]
    );
    

    console.log("Data inserted successfully");
    return NextResponse.json(
      { message: "Data inserted successfully" },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to insert data", details: error.message },
      { status: 500 }
    );
  } finally {
    if (connection) {
      await connection.end();
      console.log("Database connection closed");
    }
  }
}
