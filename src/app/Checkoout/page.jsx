'use client'
import { useState } from "react";
import axios from "axios";

export default function PaymentPage() {
  const [formData, setFormData] = useState({
    amount: 2000, 
    productName: "Sample Product",
    customerEmail: "",
    customerPhone: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePayment = async () => {
    try {
      const response = await axios.post("/api/Transionaction", formData, {
        headers: { "Content-Type": "application/json" },
      });

      if (response.data.url) {
        const { payUData, url } = response.data;
        const payuForm = document.createElement("form");
        payuForm.method = "POST";
        payuForm.action = url;

        Object.keys(payUData).forEach((key) => {
          const input = document.createElement("input");
          input.type = "hidden";
          input.name = key;
          input.value = payUData[key];
          payuForm.appendChild(input);
        });

        document.body.appendChild(payuForm);
        payuForm.submit(); 
      }
    } catch (error) {
      console.error("Payment Error:", error.response?.data?.error || error.message);
    }
  };

  return (
    <div className="flex flex-col items-center p-10">
      <h2 className="text-2xl font-bold mb-4">PayU Money Payment</h2>

      <input
        type="email"
        name="customerEmail"
        placeholder="Enter Email"
        value={formData.customerEmail}
        onChange={handleChange}
        className="border p-2 mb-2 w-80"
        required
      />

      <input
        type="text"
        name="customerPhone"
        placeholder="Enter Phone Number"
        value={formData.customerPhone}
        onChange={handleChange}
        className="border p-2 mb-2 w-80"
        required
      />

      <button
        onClick={handlePayment}
        className="bg-green-500 text-white px-6 py-2 mt-3 rounded"
      >
        Pay Now
      </button>
    </div>
  );
}
