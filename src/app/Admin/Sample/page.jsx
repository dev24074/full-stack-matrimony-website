"use client";
import React, { useEffect, useState } from "react";

export default function MenuDetails() {
  const [datafullget, setdatafullget] = useState({});

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("/Admin/Api/menudetails");
        const result = await response.json();
        setdatafullget(result);
      } catch (error) {
        console.error("Error fetching religion/cast data:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <div>
      <h2>Menu Details</h2>

      {Object.keys(datafullget).map((categoryKey) => (
        <div key={categoryKey} style={{ marginBottom: "20px" }}>
          <h3 style={{ textTransform: "capitalize" }}>{categoryKey}</h3>
          <ul>
            {datafullget[categoryKey].map((item, index) => (
              <li key={index}>
                {Object.entries(item).map(([key, value]) => (
                  <div key={key}>
                    <strong>{key}:</strong> {value?.toString()}
                  </div>
                ))}
                <hr />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
