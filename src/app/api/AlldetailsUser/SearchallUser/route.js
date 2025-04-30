import { createConnection } from "../../../../database/sql";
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

export async function GET() {
  let connection;

  try {
    connection = await createConnection();

    const [users] = await connection.execute(
      `  SELECT 
                u.id AS user_id, u.email,u.Account_Type, u.mobile,u.Broker_Id, u.created_at, u.choosetherelative, u.Rigsternumber, u.Gender,
                ub.register_number, ub.marital_status, ub.height, ub.age, ub.children_count, ub.children_type, 
                ub.mother_language, ub.physical_status, ub.body_type, ub.complexion, ub.physical_reason, ub.date_of_birth,
                ua.about_me, ua.image_url, ua.created_at AS ua_created_at,
                r.religion, r.cast, r.subcast, r.gothram, r.star, r.rassi, r.dosham, r.doahamname,
                m.creation, m.fun, m.fitness, m.Other, m.created_at AS m_created_at,
                f.familystatus, f.familyvalue, f.familytype, f.fathername, f.mothername, f.occupation, f.sibling, f.siblingmaragedetails,
                e.Higher_education, e.employee_type, e.employee_company_details, e.additionaldegree, 
                e.money_type, e.salary_duration, e.country, e.city, e.citizenship, e.workname,
                es.convenient_name
            FROM users u
            LEFT JOIN user_basic_details ub ON u.Rigsternumber = ub.register_number
            LEFT JOIN user_additional_details ua ON u.Rigsternumber = ua.Rigsternumber
            LEFT JOIN religion_information r ON u.Rigsternumber = r.Rigsternumber
            LEFT JOIN matchhobbies m ON u.Rigsternumber = m.Registernumber
            LEFT JOIN family_information f ON u.Rigsternumber = f.Rigsternumber
            LEFT JOIN employment_information e ON u.Rigsternumber = e.Rigsternumber
            LEFT JOIN contact_information es ON u.Rigsternumber = es.Rigsternumber

      `
    );

    await connection.end();

    if (users.length === 0) {
      return NextResponse.json({ error: "No users found" }, { status: 404 });
    }

    const encryptedUsers = users.map((user) => ({
      ...user,
      email: encryptData(user.email || ""),
      mobile: encryptData(user.mobile || ""),
    }));

    return NextResponse.json({ data: encryptedUsers }, { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: error.message || "Failed to retrieve users" },
      { status: 500 }
    );
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}
