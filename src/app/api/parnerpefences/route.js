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
    const RegisterNumber = formData.get("Rigsternumber");
    let PreferenceAge = formData.get("PreferenceAge");
    let PreferenceHeight = formData.get("PreferenceHeight");
    let PreferenceMaritalStatus = formData.get("PreferenceMaritalStatus");
    let PreferencePhysicalStatus = formData.get("PreferencePhysicalStatus");
    let FoodType = formData.get("FoodType");
    let HomeType = formData.get("HomeType");
    let Citizenship = formData.get("Citizenship");
    let EducationType = formData.get("EducationType");
    let Occupation = formData.get("Occupation");
    let Salary = formData.get("Salary");
    if (!RegisterNumber) {
      return NextResponse.json({ error: "Rigsternumber is required" }, { status: 400 });
    }



    const parseJSON = (value) => {
      try {
        return JSON.stringify(JSON.parse(value));
      } catch {
        return JSON.stringify(value);
      }
    };

    PreferenceMaritalStatus = parseJSON(PreferenceMaritalStatus);
    PreferenceAge = parseJSON(PreferenceAge);
    PreferenceHeight = parseJSON(PreferenceHeight);
    PreferencePhysicalStatus = parseJSON(PreferencePhysicalStatus);
    FoodType = parseJSON(FoodType);
    HomeType = parseJSON(HomeType);
    Citizenship = parseJSON(Citizenship);
    EducationType = parseJSON(EducationType);
    Salary = parseJSON(Salary);
    Occupation = parseJSON(Occupation);
    connection = await createConnection();
    console.log("Connected to the database");
    await connection.execute(
      `INSERT INTO preferences 
      (Rigsternumber,PreferenceAge,PreferenceHeight,PreferenceMaritalStatus,PreferencePhysicalStatus,FoodType,HomeType,Citizenship,EducationType,Occupation,Salary) 
      VALUES (?,?,?,?,?,?,?,?,?,?,?)`,
      [RegisterNumber,PreferenceAge,PreferenceHeight,PreferenceMaritalStatus,PreferencePhysicalStatus,FoodType,HomeType,Citizenship,EducationType,Occupation,Salary]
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

