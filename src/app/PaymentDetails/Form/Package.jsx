import { useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";

const PricingPlans = () => {
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [loading, setLoading] = useState(false);
  const [loadingPlans, setLoadingPlans] = useState(true);
  const [error, setError] = useState(null);
  const [userdetails, setUserdetails] = useState({});
  const [plans, setPlans] = useState([]);

  useEffect(() => {
    (async () => {
      setLoadingPlans(true);
      try {
        const token = localStorage.getItem("jwtToken");
        if (!token) {
          console.error("JWT token not found.");
          setError("User not authenticated.");
          return;
        }

        let decodedToken;
        try {
          decodedToken = jwtDecode(token);
        } catch (err) {
          console.error("Invalid token:", err);
          setError("Session expired. Please log in again.");
          return;
        }

        const storedId = decodedToken?.userId;
        if (!storedId) {
          console.error("No user ID found in token.");
          setError("User not found.");
          return;
        }

        const userRes = await fetch(`/api/conditonalapi/?id=${storedId}`);
        if (!userRes.ok) throw new Error(`User fetch failed: ${userRes.status}`);
        const userData = await userRes.json();
        console.log(userData);
        
        setUserdetails(userData);

        const packagesRes = await fetch("/api/packagedetails");
        if (!packagesRes.ok) throw new Error(`Packages fetch failed: ${packagesRes.status}`);
        const { data } = await packagesRes.json();

        const mappedPlans = data.map(pkg => ({
          title: pkg.package_name,
          months: pkg.duration_days >= 150 ? "Unlimited" : Math.ceil(pkg.duration_days / 30),
          price: parseFloat(pkg.price),
          oldPrice: parseFloat(pkg.price) + parseFloat(pkg.DiscountofPackage),
          Selectdperson: pkg.Selectdperson,
          Blockedusercount: pkg.Blockedusercount,
          discount: Math.round(
            (parseFloat(pkg.DiscountofPackage) / (parseFloat(pkg.price) + parseFloat(pkg.DiscountofPackage))) * 100
          ),
          isPopular: pkg.package_name.includes("Prime"),
          duration_days: pkg.duration_days,
        }));

        setPlans(mappedPlans);
      } catch (error) {
        console.error("Error:", error);
        setError("Failed to load plans. Please try again later.");
      } finally {
        setLoadingPlans(false);
      }
    })();
  }, []);

  const handlePayment = async () => {
    if (!selectedPlan) {
      alert("Please select a plan first.");
      return;
    }

    setLoading(true);

    const expireddate =
      selectedPlan.months === "Unlimited"
        ? "Unlimited"
        : (() => {
            const days = Number(selectedPlan.duration_days);
            if (isNaN(days)) return "Invalid";
            return new Date(Date.now() + days * 86400000).toISOString().split("T")[0];
          })();

    const paymentDetails = {
      amount: selectedPlan.price,
      RegisterNumber: userdetails.Rigsternumber,
      firstname: userdetails.name || "John Doe",
      email: userdetails.email || "johndoe@example.com",
      phone: userdetails.mobile || "9876543210",
      expireddate,
      selectcount: selectedPlan.Selectdperson,
      blockedcount: selectedPlan.Blockedusercount,
      userPaymentStatus: "Active",
      productinfo: selectedPlan.title,
    };

    try {
      const response = await fetch("/api/Transionaction", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(paymentDetails),
      });

      const data = await response.json();

      if (response.ok) {
        window.location.href = data.action;
      } else {
        alert("Payment failed: " + (data.error || "Unknown error"));
      }
    } catch (error) {
      console.error("Payment error:", error);
      alert("Error initiating payment.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center py-10 px-5 bg-gray-50 min-h-screen">
      <h2 className="text-2xl font-semibold text-gray-900 mb-3">
        Pay now to contact matches
      </h2>

      {error && (
        <div className="text-red-600 mb-6 text-center">{error}</div>
      )}

      {loadingPlans ? (
        <p className="text-gray-600">Loading plans...</p>
      ) : (
        <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-5 max-w-4xl w-full">
          {plans.map((plan, index) => (
            <PricingCard
              key={index}
              {...plan}
              isSelected={selectedPlan?.title === plan.title}
              onSelect={() => setSelectedPlan(plan)}
            />
          ))}
        </div>
      )}

      {selectedPlan && !loadingPlans && (
        <button
          className={`mt-6 px-6 py-2 rounded-lg shadow transition text-white ${
            loading ? "bg-orange-300 cursor-not-allowed" : "bg-orange-500 hover:bg-orange-600"
          }`}
          onClick={handlePayment}
          disabled={loading}
        >
          {loading ? "Processing..." : `Pay Now $${selectedPlan.price}`}
        </button>
      )}
    </div>
  );
};

const PricingCard = ({
  title,
  months,
  price,
  oldPrice,
  discount,
  isPopular,
  isSelected,
  onSelect,
}) => {
  return (
    <div
      className={`relative border p-5 rounded-lg shadow-sm bg-white text-center cursor-pointer transition ${
        isPopular ? "border-pink-500" : "border-gray-300"
      } ${isSelected ? "ring-2 ring-orange-500" : ""}`}
      onClick={onSelect}
    >
      {isPopular && (
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 bg-pink-500 text-white px-3 py-1 text-xs rounded-b-md">
          BEST SELLING
        </div>
      )}
      <h3 className="text-lg font-semibold text-gray-900 mt-6">{title}</h3>
      <p className="text-gray-600">{months} {months === "Unlimited" ? "" : "Months"}</p>
      <p className="text-green-600 font-bold">SAVE {discount}%</p>
      <p className="text-gray-400 line-through">${oldPrice.toFixed(2)}</p>
      <p className="text-2xl font-bold">${price.toFixed(2)}</p>
    </div>
  );
};

export default PricingPlans;
