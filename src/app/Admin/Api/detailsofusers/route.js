import { NextResponse } from "next/server";
import { createConnection } from "../../../../database/sql";

export async function GET(req) {
  try {
    const connection = await createConnection();
    const query = `
      SELECT 
          u.id AS user_id,
          u.email,
          u.mobile,
          u.choosetherelative,
          u.Rigsternumber,
          u.Gender,
          u.Account_Type,
          u.Select_count,
          u.Blocked_count,
          u.AdminNumber,
          u.created_at AS user_created_at,
          ubd.register_number,
          ubd.marital_status,
          ubd.height,
          ubd.age,
          ubd.children_count,
          ubd.children_type,
          ubd.mother_language,
          ubd.physical_status,
          ubd.body_type,
          ubd.complexion,
          ubd.physical_reason,
          ubd.date_of_birth,
          uad.about_me,
          uad.image_url,
          uad.created_at AS additional_details_created_at,
          pr.preferencereligion,
          pr.preferencecast,
          pr.preferencesubcast,
          pr.preferencemothertongue,
          pr.preferencesatrt,
          pr.preferencerassi,
          pr.preferencedosham,
          pr.preferencetime,
          pr.doshamname,
          p.PreferenceMaritalStatus,
          p.PreferencePhysicalStatus,
          p.FoodType,
          p.HomeType,
          p.Citizenship,
          p.EducationType,
          p.Occupation,
          p.PreferenceHeight,
          p.PreferenceAge,
          p.Salary,
          mh.creation,
          mh.fun,
          mh.fitness,
          mh.Other,
          fi.familystatus,
          fi.familyvalue,
          fi.familytype,
          fi.fathername,
          fi.mothername,
          fi.occupation AS family_occupation,
          fi.sibling,
          fi.siblingmaragedetails,
          ei.Higher_education,
          ei.employee_type,
          ei.employee_company_details,
          ei.additionaldegree,
          ei.money_type,
          ei.salary_duration,
          ei.country AS employment_country,
          ei.city AS employment_city,
          ei.citizenship AS employment_citizenship,
          ei.workname,
          ei.additionaldegreeemployment_informationemployment_information,
          ci.contact_person_name,
          ci.convenient_name,
          ci.convenient_time,
          ci.contact_number,
          ci.street,
          ci.city AS contact_city,
          ci.country AS contact_country,
          ci.pincode
      FROM 
          users u
      LEFT JOIN user_basic_details ubd ON u.Rigsternumber = ubd.register_number
      LEFT JOIN user_additional_details uad ON u.Rigsternumber = uad.Rigsternumber
      LEFT JOIN preferencesrelgoud pr ON u.Rigsternumber = pr.Rigsternumber
      LEFT JOIN preferences p ON u.Rigsternumber = p.Rigsternumber
      LEFT JOIN matchhobbies mh ON u.Rigsternumber = mh.Registernumber
      LEFT JOIN family_information fi ON u.Rigsternumber = fi.Rigsternumber
      LEFT JOIN employment_information ei ON u.Rigsternumber = ei.Rigsternumber
      LEFT JOIN contact_information ci ON u.Rigsternumber = ci.Rigsternumber;
    `;

    const [rows] = await connection.execute(query);

    return NextResponse.json({ data: rows });

  } catch (error) {
    console.error("Error executing query:", error);
    return NextResponse.json({ error: "Failed to fetch data" }, { status: 500 });
  }
}
