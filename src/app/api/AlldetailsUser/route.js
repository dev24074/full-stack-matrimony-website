import { createConnection } from "../../../database/sql";
import { NextResponse } from "next/server";
import crypto from "crypto";

const encryptData = (text) => {
  const algorithm = "aes-256-cbc";
  const key = crypto.scryptSync("your-secret-key", "salt", 32);
  const iv = crypto.randomBytes(16);
  const cipher = crypto.createCipheriv(algorithm, key, iv);
  let encrypted = cipher.update(text, "utf8", "hex");
  encrypted += cipher.final("hex");
  return `${iv.toString("hex")}:${encrypted}`;
};

const decryptData = (encryptedText) => {
  const algorithm = "aes-256-cbc";
  const key = crypto.scryptSync("your-secret-key", "salt", 32);
  const [ivHex, encrypted] = encryptedText.split(":");
  const iv = Buffer.from(ivHex, "hex");
  const decipher = crypto.createDecipheriv(algorithm, key, iv);
  let decrypted = decipher.update(encrypted, "hex", "utf8");
  decrypted += decipher.final("utf8");
  return decrypted;
};

export async function GET(req) {
  let connection;

  try {
    const { searchParams } = new URL(req.url);
    const register_number = searchParams.get("register_number");

    if (!register_number) {
      return NextResponse.json(
        { error: "Register number is required" },
        { status: 400 }
      );
    }

    connection = await createConnection();

    const [user] = await connection.execute(
      `SELECT 
        ubd.id AS A_id,
        ubd.register_number AS Rigsternumber,
        ubd.marital_status,
        ubd.height AS ubd_height,
        ubd.age AS ubd_age,
        ubd.date_of_birth,
        ubd.children_count,
        ubd.children_type,
        ubd.mother_language,
        ubd.physical_status AS ubd_physical_status,
        ubd.body_type,
        ubd.complexion,
        ubd.physical_reason,
        ubd.date_of_birth,
        ci.contact_person_name,
        ci.convenient_name,
        ci.convenient_time,
        ci.contact_number,
        ci.street,
        ci.city AS ci_city,
        ci.country AS ci_country,
        ci.pincode,
        ei.Higher_education,
        ei.employee_type,
        ei.employee_company_details,
        ei.additionaldegree,
        ei.money_type,
        ei.salary_duration,
        ei.country AS ei_country,
        ei.city AS ei_city,
        ei.citizenship AS ei_citizenship,
        ei.workname,
        fi.familystatus,
        fi.familyvalue,
        fi.familytype,
        fi.fathername,
        fi.mothername,
        fi.occupation AS fi_occupation,
        fi.sibling,
        fi.siblingmaragedetails,
        mh.creation AS mh_creation,
        mh.fun AS mh_fun,
        mh.fitness AS mh_fitness,
        mh.Other AS mh_other,
        p.PreferenceAge,
        p.PreferenceHeight,
        p.PreferenceMaritalStatus,
        p.PreferencePhysicalStatus,
        p.FoodType,
        p.HomeType,
        p.Citizenship,
        p.EducationType,
        p.Occupation AS p_occupation,
        p.created_at AS p_created_at,
        p.Salary,
        pr.preferencereligion,
        pr.preferencecast,
        pr.preferencesubcast,
        pr.preferencemothertongue,
        pr.preferencesatrt,
        pr.preferencerassi,
        pr.preferencedosham,
        pr.preferencetime,
        pr.doshamname,
        ri.religion,
        ri.cast,
        ri.subcast,
        ri.gothram,
        ri.star,
        ri.rassi,
        ri.dosham,
        ri.doahamname,
        u.email,
        u.password,
        u.mobile,
        u.choosetherelative,
        u.otp,
        u.otp_expiry,
        u.Account_Type,
        u.created_at AS u_created_at,
        u.choosetherelative,
        uad.about_me,
        uad.image_url,
        uad.created_at AS uad_created_at
      FROM 
        user_basic_details ubd
      LEFT JOIN contact_information ci ON ubd.register_number = ci.Rigsternumber
      LEFT JOIN employment_information ei ON ubd.register_number = ei.Rigsternumber
      LEFT JOIN family_information fi ON ubd.register_number = fi.Rigsternumber
      LEFT JOIN matchhobbies mh ON ubd.register_number = mh.Registernumber
      LEFT JOIN preferences p ON ubd.register_number = p.Rigsternumber
      LEFT JOIN preferencesrelgoud pr ON ubd.register_number = pr.Rigsternumber
      LEFT JOIN religion_information ri ON ubd.register_number = ri.Rigsternumber
      LEFT JOIN users u ON ubd.register_number = u.Rigsternumber
      LEFT JOIN user_additional_details uad ON ubd.register_number = uad.Rigsternumber
      WHERE ubd.register_number = ?`,
      [register_number]
    );

    await connection.end();

    if (user.length === 0) {
      return NextResponse.json(
        { error: "User not found" },
        { status: 404 }
      );
    }

    const encryptedUser = {
      ...user[0],
      email: encryptData(user[0].email || ""),
      mobile: encryptData(user[0].mobile || ""),
    };
    const cleanUser = {
      ...user[0],
 
      email: user[0].email || "",
      mobile: user[0].mobile || "",
    };

    return NextResponse.json(
      { data: encryptedUser },
      { status: 200 }
    );
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: error.message || "Failed to retrieve user data" },
      { status: 500 }
    );
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}
