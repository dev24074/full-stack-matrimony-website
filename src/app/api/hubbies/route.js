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

    const Rigsternumber = formData.get("Registernumber");
    let creation = formData.get("creation");
    let fun = formData.get("fun");
    let fitness = formData.get("fitness");
    let Other = formData.get("Other");

    if (!Rigsternumber) {
      return NextResponse.json(
        { error: "Rigsternumber is required" },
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

    creation = parseJSON(creation);
    fun = parseJSON(fun);
    fitness = parseJSON(fitness);
    Other = parseJSON(Other);

    connection = await createConnection();
    console.log("Connected to the database");

    await connection.execute(
      `INSERT INTO matchhobbies 
      (Registernumber, creation, fun, fitness, Other) 
      VALUES (?,?,?,?,?)`,
      [Rigsternumber, creation, fun, fitness, Other]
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
