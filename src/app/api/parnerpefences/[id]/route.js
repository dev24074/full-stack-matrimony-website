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
    const PreferenceAge = formData.get("PreferenceAge");
    const PreferenceHeight = formData.get("PreferenceHeight");
    let PreferenceMaritalStatus = formData.get("PreferenceMaritalStatus");
    let PreferencePhysicalStatus = formData.get("PreferencePhysicalStatus");
    let FoodType = formData.get("FoodType");
    let HomeType = formData.get("HomeType");
    let Citizenship = formData.get("Citizenship");
    let EducationType = formData.get("EducationType");
    let Occupation = formData.get("Occupation");
    let Salary = formData.get("Salary");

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

    PreferenceMaritalStatus = parseJSON(PreferenceMaritalStatus);
    PreferencePhysicalStatus = parseJSON(PreferencePhysicalStatus);
    FoodType = parseJSON(FoodType);
    HomeType = parseJSON(HomeType);
    Citizenship = parseJSON(Citizenship);
    EducationType = parseJSON(EducationType);
    Occupation = parseJSON(Occupation);
    Salary = parseJSON(Salary);

    connection = await createConnection();
    console.log("Connected to the database");

    const [rows] = await connection.execute(
        `UPDATE preferences SET Rigsternumber=?, 
        PreferenceAge = ?, 
        PreferenceHeight = ?, 
        PreferenceMaritalStatus = ?, 
        PreferencePhysicalStatus = ?, 
        FoodType = ?, 
        HomeType = ?, 
        Citizenship = ?, 
        EducationType = ?, 
        Occupation = ? ,
        Salary = ? 
        WHERE id = ?`,
        [
            Rigsternumber,
            PreferenceAge,PreferenceHeight,PreferenceMaritalStatus,PreferencePhysicalStatus,FoodType,HomeType,Citizenship,EducationType,Occupation,Salary,id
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
