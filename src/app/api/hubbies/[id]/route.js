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
    const Registernumber = formData.get("Registernumber");
    let creation = formData.get("creation");
    let fun = formData.get("fun");
    let fitness = formData.get("fitness");
    let Other = formData.get("Other");

    if (!id) {
      return NextResponse.json(
        { error: "id is required for updating data" },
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
    const [rows] = await connection.execute(
      `SELECT * FROM matchhobbies WHERE id = ?`,
      [id]
    );

    if (rows.length === 0) {
      return NextResponse.json(
        { error: "Record not found" },
        { status: 404 }
      );
    }
    await connection.execute(
      `UPDATE matchhobbies 
      SET creation = ?, fun = ?, fitness = ?, Other = ?, Registernumber = ? 
      WHERE id = ?`,
      [creation, fun, fitness, Other, Registernumber, id]
    );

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
