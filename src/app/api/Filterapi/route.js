import { createConnection } from "../../../database/sql";
import { NextResponse } from "next/server";
import crypto from "crypto";

const encryptData = (text) => {
  if (!text) return "";
  const algorithm = "aes-256-cbc";
  const key = crypto.scryptSync("your-secret-key", "salt", 32);
  const iv = crypto.randomBytes(16);
  const cipher = crypto.createCipheriv(algorithm, key, iv);
  let encrypted = cipher.update(text, "utf8", "hex");
  encrypted += cipher.final("hex");
  return `${iv.toString("hex")}:${encrypted}`;
};

export async function GET(req) {
  let connection;
  try {
    const { searchParams } = new URL(req.url);
    const params = [];
    const filters = {
      minAge: searchParams.get("minAge"),
      maxAge: searchParams.get("maxAge"),
      min_height: searchParams.get("min_height"),
      max_height: searchParams.get("max_height"),
      marital_status: searchParams.get("marital_status"),
      city: searchParams.get("city"),
      education: searchParams.get("education"),
      religion: searchParams.get("religion"),
      cast: searchParams.get("cast"),
      subcast: searchParams.get("subcast"),
      gothram: searchParams.get("gothram"),
      star: searchParams.get("star"),
      rassi: searchParams.get("rassi"),
      dosham: searchParams.get("doahamname"),
      gender: searchParams.get("gender"),
      doahamname: searchParams.get("doahamname"),
      employee_type: searchParams.get("employee_type"),
      employee_company_details: searchParams.get("employee_company_details"),
      additionaldegree: searchParams.get("additionaldegree"),
      money_type: searchParams.get("money_type"),
      salary_duration: searchParams.get("salary_duration"),
      country: searchParams.get("country"),
      workname: searchParams.get("workname"),
      citizenship: searchParams.get("citizenship"),
      familyvalue: searchParams.get("familyvalue"),
      familystatus: searchParams.get("familystatus"),
    };

    connection = await createConnection();

    let query = `
      SELECT 
        ubd.id AS A_id,
        ubd.register_number AS Rigsternumber,
        ubd.marital_status,
        ubd.height AS ubd_height,
        ubd.age AS ubd_age,
        ubd.mother_language,
        ubd.body_type,
        ubd.complexion,
        ci.convenient_name,
        ci.city AS ci_city,
        ei.Higher_education,
        ei.employee_type,
        ei.employee_company_details,
        ei.additionaldegree,
        ei.money_type,
        ei.salary_duration,
        ei.country,
        ei.city AS ei_city,
        ei.citizenship,
        ei.workname,
        fi.familystatus,
        fi.familyvalue,
        ri.religion,
        ri.cast,
        ri.subcast,
        ri.gothram,
        ri.star,
        ri.rassi,
        ri.dosham,
        ri.doahamname,
        u.Gender,
        uad.image_url
      FROM user_basic_details ubd
      LEFT JOIN contact_information ci ON ubd.register_number = ci.Rigsternumber
      LEFT JOIN employment_information ei ON ubd.register_number = ei.Rigsternumber
      LEFT JOIN family_information fi ON ubd.register_number = fi.Rigsternumber
      LEFT JOIN religion_information ri ON ubd.register_number = ri.Rigsternumber
      LEFT JOIN users u ON ubd.register_number = u.Rigsternumber
      LEFT JOIN user_additional_details uad ON ubd.register_number = uad.Rigsternumber
      WHERE 1=1
    `;

    if (filters.minAge) {
      query += " AND ubd.age >= ?";
      params.push(parseInt(filters.minAge));
    }
    
    if (filters.maxAge) {
      query += " AND ubd.age <= ?";
      params.push(parseInt(filters.maxAge));
    }
    
    if (filters.min_height && filters.max_height) {
      query += " AND ubd.height BETWEEN ? AND ?";
      params.push(parseInt(filters.min_height), parseInt(filters.max_height));
    }
    if (filters.city) {
      query += " AND ci.city = ?";
      params.push(filters.city);
    }
    
    if (filters.gender) {
        const swappedGender = filters.gender.toLowerCase() === "male" ? "female" : "male";
        query += " AND u.Gender = ?";
        params.push(swappedGender);
    }
    
    if (filters.dosham) {
      query += " AND ri.doahamname = ?";
      params.push(filters.dosham);
    }

    const addMultiFilter = (param, column) => {
      if (param) {
        const values = param.split(",");
        const placeholders = values.map(() => "?").join(", ");
        query += ` AND ${column} IN (${placeholders})`;
        params.push(...values);
      }
    };

    addMultiFilter(filters.marital_status, "ubd.marital_status");
    addMultiFilter(filters.education, "ei.Higher_education");
    addMultiFilter(filters.religion, "ri.religion");
    addMultiFilter(filters.cast, "ri.cast");
    addMultiFilter(filters.subcast, "ri.subcast");
    addMultiFilter(filters.gothram, "ri.gothram");
    addMultiFilter(filters.star, "ri.star");
    addMultiFilter(filters.rassi, "ri.rassi");
    addMultiFilter(filters.doahamname, "ri.doahamname");
    addMultiFilter(filters.employee_type, "ei.employee_type");
    addMultiFilter(filters.additionaldegree, "ei.additionaldegree");
    addMultiFilter(filters.money_type, "ei.money_type");
    addMultiFilter(filters.salary_duration, "ei.salary_duration");
    addMultiFilter(filters.country, "ei.country");
    addMultiFilter(filters.workname, "ei.workname");
    addMultiFilter(filters.citizenship, "ei.citizenship");
    addMultiFilter(filters.familystatus, "fi.familystatus");
    addMultiFilter(filters.familyvalue, "fi.familyvalue");

    const [users] = await connection.execute(query, params);
    await connection.end();


    const encryptedUsers = users.map((user) => ({
      ...user,
      email: encryptData(user.email || ""),
      mobile: encryptData(user.mobile || ""),
    }));

    return NextResponse.json({ data: encryptedUsers }, { status: 200 });
  } catch (error) {
    console.error("Error fetching users:", error);
    return NextResponse.json(
      { error: error.message || "Failed to retrieve data" },
      { status: 500 }
    );
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}
