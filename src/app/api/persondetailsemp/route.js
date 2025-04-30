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
    const Higher_education = formData.get("Higher_education");
    const employee_type = formData.get("employee_type");
    const employee_company_details = formData.get("employee_company_details");
    const additionaldegree = formData.get("additionaldegree");
    const money_type = formData.get("money_type");
    const salary_duration = formData.get("salary_duration");
    const country = formData.get("country");
    const city = formData.get("city");
    const citizenship = formData.get("citizenship");
    const workname = formData.get("workname");
    if (!Rigsternumber) {
      return NextResponse.json({ error: "Rigsternumber is required" }, { status: 400 });
    }
    connection = await createConnection();
    console.log("Connected to the database");
    await connection.execute(
      `INSERT INTO employment_information 
      (Rigsternumber,Higher_education,employee_type,employee_company_details,additionaldegree,money_type,salary_duration,country,city,citizenship,workname) 
      VALUES (?,?,?,?,?,?,?,?,?,?,?)`,
      [Rigsternumber,Higher_education,employee_type,employee_company_details,additionaldegree,money_type,salary_duration,country,city,citizenship,workname]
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

