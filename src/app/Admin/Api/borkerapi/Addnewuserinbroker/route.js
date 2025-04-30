import { NextResponse } from "next/server";
import { createConnection } from "../../../../../database/sql";
import crypto from "crypto";
import bcrypt from "bcryptjs";
import fs from "fs";
import path from "path";

export const config = {
  api: {
    bodyParser: false,
  },
};

function generateRandomPassword() {
  return crypto.randomBytes(4).toString("hex");
}

export async function POST(req) {
  let connection;
  try {
    const contentType = req.headers.get("content-type") || "";
    if (!contentType.includes("multipart/form-data")) {
      return NextResponse.json({ error: "Invalid content type" }, { status: 400 });
    }

    const formData = await req.formData();
    const getField = (key, fallback = "") => formData.get(key) || fallback;

    const email = getField("email");
    const mobile = getField("mobile");
    const Broker_Id = getField("Broker_Id");
    const choosetherelative = getField("choosetherelative");

    if (!email || !mobile || !Broker_Id || !choosetherelative) {
      return NextResponse.json(
        { error: "Missing required fields: email, mobile, Broker_Id, choosetherelative" },
        { status: 400 }
      );
    }

    const plainPassword = generateRandomPassword();
    const hashedPassword = await bcrypt.hash(plainPassword, 10);
    const Account_Type = getField("Account_Type", "Free");
    const Gender = getField("Gender", "Not Specified");

    connection = await createConnection();

    const [lastRecord] = await connection.execute("SELECT Rigsternumber FROM users ORDER BY id DESC LIMIT 1");
    let lastNumber = 20000;
    if (lastRecord.length > 0) {
      const digits = parseInt(lastRecord[0].Rigsternumber.replace("KT", ""), 10);
      if (!isNaN(digits)) lastNumber = digits + 1;
    }
    const Rigsternumber = `KT${lastNumber}`;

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
    const imageUrlsJson = JSON.stringify(imageUrls);

    await connection.beginTransaction();

    await connection.execute(
      `INSERT INTO users (email, password, mobile, choosetherelative, Gender, Account_Type, Broker_Id, Rigsternumber, Select_count, Blocked_count) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, 10, 10)`,
      [email, hashedPassword, mobile, choosetherelative, Gender, Account_Type, Broker_Id, Rigsternumber]
    );

    await connection.execute(
      `INSERT INTO user_basic_details (register_number, marital_status, height, age, children_count, children_type, mother_language, physical_status, body_type, complexion, physical_reason, date_of_birth)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        Rigsternumber,
        getField("marital_status"),
        getField("height"),
        getField("age"),
        getField("children_count"),
        getField("children_type"),
        getField("mother_language"),
        getField("physical_status"),
        getField("body_type"),
        getField("complexion"),
        getField("physical_reason"),
        getField("date_of_birth"),
      ]
    );

    await connection.execute(
      `INSERT INTO user_additional_details (Rigsternumber, about_me, image_url, created_at)
       VALUES (?, ?, ?, ?)`,
      [Rigsternumber, getField("about_me"), imageUrlsJson, new Date()]
    );

    const dosham = getField("dosham")?.trim();
    const doshamname = dosham === "YES" ? getField("doshamname") : "";

    await connection.execute(
      `INSERT INTO religion_information (Rigsternumber, religion, cast, subcast, gothram, star, rassi, dosham, doahamname)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        Rigsternumber,
        getField("religion"),
        getField("cast"),
        getField("subcast"),
        getField("gothram"),
        getField("star"),
        getField("rassi"),
        dosham,
        doshamname,
      ]
    );

    const stringify = (key) => JSON.stringify(getField(key));

    await connection.execute(
      `INSERT INTO preferencesrelgoud 
       (Rigsternumber, preferencereligion, preferencecast, preferencesubcast, preferencemothertongue, preferencesatrt, preferencerassi, preferencedosham, preferencetime, doshamname)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        Rigsternumber,
        stringify("preferencereligion"),
        stringify("preferencecast"),
        stringify("preferencesubcast"),
        stringify("preferencemothertongue"),
        stringify("preferencesatrt"),
        stringify("preferencerassi"),
        stringify("preferencedosham"),
        stringify("preferencetime"),
        stringify("doshamname"),
      ]
    );

    await connection.execute(
      `INSERT INTO preferences 
       (Rigsternumber, PreferenceMaritalStatus, PreferencePhysicalStatus, FoodType, HomeType, Citizenship, EducationType, Occupation, PreferenceHeight, PreferenceAge, Salary, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        Rigsternumber,
        stringify("PreferenceMaritalStatus"),
        stringify("PreferencePhysicalStatus"),
        stringify("FoodType"),
        stringify("HomeType"),
        stringify("Citizenship"),
        stringify("EducationType"),
        stringify("Occupation"),
        stringify("PreferenceHeight"),
        stringify("PreferenceAge"),
        stringify("Salary"),
        new Date(),
      ]
    );

    await connection.execute(
      `INSERT INTO employment_information 
       (Rigsternumber, Higher_education, employee_type, employee_company_details, additionaldegree, money_type, salary_duration, country, city, citizenship, workname, additionaldegreeemployment_informationemployment_information)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        Rigsternumber,
        getField("Higher_education"),
        getField("employee_type"),
        getField("employee_company_details"),
        getField("additionaldegree"),
        getField("money_type"),
        getField("salary_duration"),
        getField("country"),
        getField("city"),
        getField("citizenship", "Unknown"),
        getField("workname"),
        "",
      ]
    );

    await connection.execute(
      `INSERT INTO family_information 
       (Rigsternumber, familystatus, familyvalue, familytype, fathername, mothername, occupation, sibling, siblingmaragedetails)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        Rigsternumber,
        getField("familystatus"),
        getField("familyvalue"),
        getField("familytype"),
        getField("fathername"),
        getField("mothername"),
        getField("occupation"),
        getField("sibling"),
        getField("siblingmaragedetails"),
      ]
    );

    await connection.execute(
      `INSERT INTO contact_information 
       (Rigsternumber, contact_person_name, convenient_name, convenient_time, contact_number, street, city, country, pincode)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        Rigsternumber,
        getField("contact_person_name"),
        getField("convenient_name"),
        getField("convenient_time"),
        getField("contact_number"),
        getField("street"),
        getField("city"),
        getField("country"),
        getField("pincode"),
      ]
    );

    await connection.commit();

    return NextResponse.json({
      message: "User registered successfully",
      Rigsternumber,
      email,
      password: plainPassword,
      mobile,
      choosetherelative,
      Gender,
      Account_Type,
      imageUrls,
      user_basic_details: {
        marital_status: getField("marital_status"),
        height: getField("height"),
        age: getField("age"),
        children_count: getField("children_count"),
        children_type: getField("children_type"),
        mother_language: getField("mother_language"),
        physical_status: getField("physical_status"),
        body_type: getField("body_type"),
        complexion: getField("complexion"),
        physical_reason: getField("physical_reason"),
        date_of_birth: getField("date_of_birth"),
      },
      user_additional_details: {
        about_me: getField("about_me"),
      },
      religion_information: {
        religion: getField("religion"),
        cast: getField("cast"),
        subcast: getField("subcast"),
        gothram: getField("gothram"),
        star: getField("star"),
        rassi: getField("rassi"),
        dosham,
        doshamname,
      },
      preferencesrelgoud: {
        preferencereligion: getField("preferencereligion"),
        preferencecast: getField("preferencecast"),
        preferencesubcast: getField("preferencesubcast"),
        preferencemothertongue: getField("preferencemothertongue"),
        preferencesatrt: getField("preferencesatrt"),
        preferencerassi: getField("preferencerassi"),
        preferencedosham: getField("preferencedosham"),
        preferencetime: getField("preferencetime"),
        doshamname: getField("doshamname"),
      },
      preferences: {
        PreferenceMaritalStatus: getField("PreferenceMaritalStatus"),
        PreferencePhysicalStatus: getField("PreferencePhysicalStatus"),
        FoodType: getField("FoodType"),
        HomeType: getField("HomeType"),
        Citizenship: getField("Citizenship"),
        EducationType: getField("EducationType"),
        Occupation: getField("Occupation"),
        PreferenceHeight: getField("PreferenceHeight"),
        PreferenceAge: getField("PreferenceAge"),
        Salary: getField("Salary"),
      },
      employment_information: {
        Higher_education: getField("Higher_education"),
        employee_type: getField("employee_type"),
        employee_company_details: getField("employee_company_details"),
        additionaldegree: getField("additionaldegree"),
        money_type: getField("money_type"),
        salary_duration: getField("salary_duration"),
        country: getField("country"),
        city: getField("city"),
        citizenship: getField("citizenship"),
        workname: getField("workname"),
      },
      family_information: {
        familystatus: getField("familystatus"),
        familyvalue: getField("familyvalue"),
        familytype: getField("familytype"),
        fathername: getField("fathername"),
        mothername: getField("mothername"),
        occupation: getField("occupation"),
        sibling: getField("sibling"),
        siblingmaragedetails: getField("siblingmaragedetails"),
      },
      contact_information: {
        contact_person_name: getField("contact_person_name"),
        convenient_name: getField("convenient_name"),
        convenient_time: getField("convenient_time"),
        contact_number: getField("contact_number"),
        street: getField("street"),
        city: getField("city"),
        country: getField("country"),
        pincode: getField("pincode"),
      }
    }, { status: 201 });

  } catch (error) {
    if (connection) await connection.rollback();
    console.error("Error inserting user:", error);
    return NextResponse.json({ error: "Server Error", details: error.message }, { status: 500 });
  } finally {
    if (connection) await connection.end();
  }
}
