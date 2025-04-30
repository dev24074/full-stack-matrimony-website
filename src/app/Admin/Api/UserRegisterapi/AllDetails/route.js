import { NextResponse } from "next/server";
import { createConnection } from "../../../../../database/sql";
import fs from "fs";
import path from "path";

export const config = {
  api: {
    bodyParser: false, // Required for file uploads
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

    // Handle file upload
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

    if (imageUrls.length === 0) {
      return NextResponse.json({ error: "No images were uploaded." }, { status: 400 });
    }

    const imageUrlsJson = JSON.stringify(imageUrls);

    connection = await createConnection();

    // Check if register_number already exists
    const [existingUser] = await connection.execute(
      `SELECT register_number FROM user_basic_details WHERE register_number = ?`,
      [Rigsternumber]
    );

    if (existingUser.length > 0) {
      return NextResponse.json(
        { error: "Register number already exists" },
        { status: 400 }
      );
    }

    await connection.execute(
      `INSERT INTO user_basic_details 
      (register_number, marital_status, height, age, children_count, children_type, mother_language, physical_status, body_type, complexion, physical_reason, date_of_birth) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        Rigsternumber,
        formData.get("marital_status"),
        formData.get("height"),
        formData.get("age"),
        formData.get("children_count"),
        formData.get("children_type"),
        formData.get("mother_language"),
        formData.get("physical_status"),
        formData.get("body_type"),
        formData.get("complexion"),
        formData.get("physical_reason"),
        formData.get("date_of_birth"),
      ]
    );

    await connection.execute(
      `INSERT INTO user_additional_details (Rigsternumber, about_me, image_url, created_at) 
       VALUES (?, ?, ?, ?)`,
      [Rigsternumber, about_me, imageUrlsJson, new Date()]
    );
    const dosham = formData.get("dosham");
    const formattedDosham = dosham ? dosham.toString().trim() : null;

    await connection.execute(
      `INSERT INTO religion_information 
      (Rigsternumber, religion, cast, subcast, gothram, star, rassi, dosham, doahamname) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        Rigsternumber,
        formData.get("religion"),
        formData.get("cast"),
        formData.get("subcast"),
        formData.get("gothram"),
        formData.get("star"),
        formData.get("rassi"),
        formattedDosham,
        formData.get("doshamname"),
      ]
    );

    const doshamname = formData.get("doshamname");
    const formattedDoshamname = doshamname ? JSON.stringify(doshamname) : null;

    await connection.execute(
      `INSERT INTO preferencesrelgoud 
      (Rigsternumber, preferencereligion, preferencecast, preferencesubcast, preferencemothertongue, preferencesatrt, preferencerassi, preferencedosham, preferencetime, doshamname) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        Rigsternumber,
        JSON.stringify(formData.get("preferencereligion")),
        JSON.stringify(formData.get("preferencecast")),
        JSON.stringify(formData.get("preferencesubcast")),
        JSON.stringify(formData.get("preferencemothertongue")),
        JSON.stringify(formData.get("preferencesatrt")),
        JSON.stringify(formData.get("preferencerassi")),
        JSON.stringify(formData.get("preferencedosham")),
        JSON.stringify(formData.get("preferencetime")),
        formattedDoshamname,
      ]
    );

    await connection.execute(
      `INSERT INTO preferences 
      (Rigsternumber, PreferenceMaritalStatus, PreferencePhysicalStatus, FoodType, HomeType, Citizenship, EducationType, Occupation, PreferenceHeight, PreferenceAge, Salary, created_at) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        Rigsternumber,
        JSON.stringify(formData.get("PreferenceMaritalStatus")),
        JSON.stringify(formData.get("PreferencePhysicalStatus")),
        JSON.stringify(formData.get("FoodType")),
        JSON.stringify(formData.get("HomeType")),
        JSON.stringify(formData.get("Citizenship")),
        JSON.stringify(formData.get("EducationType")),
        JSON.stringify(formData.get("Occupation")),
        JSON.stringify(formData.get("PreferenceHeight")),
        JSON.stringify(formData.get("PreferenceAge")),
        JSON.stringify(formData.get("Salary")),
        new Date(),
      ]
    );
    const citizenship = formData.get("citizenship") || "Unknown";
    await connection.execute(
      `INSERT INTO employment_information 
      (Rigsternumber, Higher_education, employee_type, employee_company_details, additionaldegree, money_type, salary_duration, country, city, citizenship, workname, additionaldegreeemployment_informationemployment_information) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        Rigsternumber,
        formData.get("Higher_education"),
        formData.get("employee_type"),
        formData.get("employee_company_details"),
        formData.get("additionaldegree"),
        formData.get("money_type"),
        formData.get("salary_duration"),
        formData.get("country"),
        formData.get("city"),
        citizenship, 
        formData.get("workname"),
        "",
      ]
    );

    await connection.execute(
      `INSERT INTO family_information 
      (Rigsternumber, familystatus, familyvalue, familytype, fathername, mothername, occupation, sibling, siblingmaragedetails) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        Rigsternumber,
        formData.get("familystatus"),
        formData.get("familyvalue"),
        formData.get("familytype"),
        formData.get("fathername"),
        formData.get("mothername"),
        formData.get("occupation"),
        formData.get("sibling"),
        formData.get("siblingmaragedetails"),
      ]
    );

    await connection.execute(
      `INSERT INTO contact_information 
      (Rigsternumber, contact_person_name, convenient_name, convenient_time, contact_number, street, city, country, pincode) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        Rigsternumber,
        formData.get("contact_person_name"),
        formData.get("convenient_name"),
        formData.get("convenient_time"),
        formData.get("contact_number"),
        formData.get("street"),
        formData.get("city"),
        formData.get("country"),
        formData.get("pincode"),
      ]
    );

    return NextResponse.json(
      { message: "Data inserted successfully", imageUrls },
      { status: 201 }
    );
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
