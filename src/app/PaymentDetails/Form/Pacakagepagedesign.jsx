import React from "react";

const PricingPlans = () => {
  return (
    <div className="flex flex-col items-center justify-center py-10 px-5 bg-gray-50">
      <h2 className="text-2xl font-semibold text-gray-900 mb-3">Pay now to contact matches</h2>
      <ul className="text-gray-700 text-center mb-6">
        <li className="flex items-center gap-2"><span className="text-orange-500">✔</span> Send <strong>unlimited messages</strong> & chat, view <strong>40 verified mobile numbers</strong></li>
        <li className="flex items-center gap-2"><span className="text-orange-500">✔</span> Check compatibility with matches by viewing <strong>unlimited horoscopes</strong></li>
        <li className="text-gray-400 line-through">View and contact ID verified matches with photos from exclusive Prime section</li>
        <li className="text-gray-400 line-through">Priority customer service helpline</li>
      </ul>
      
      <div className="grid md:grid-cols-3 gap-5 max-w-4xl w-full">
        <PricingCard title="GOLD" months={3} price={4300} oldPrice={5300} discount={19} isPopular={false} />
        <PricingCard title="PRIME GOLD" months={3} price={5200} oldPrice={7500} discount={31} isPopular={true} />
        <PricingCard title="PRIME - Till U Marry" months={"-"} price={9400} oldPrice={22500} discount={58} isPopular={false} />
      </div>
      
      <button className="mt-6 bg-orange-500 text-white px-6 py-2 rounded-lg shadow hover:bg-orange-600 transition">
        Pay Now ₹4,300
      </button>
    </div>
  );
};

const PricingCard = ({ title, months, price, oldPrice, discount, isPopular }) => {
  return (
    <div className={`relative border p-5 rounded-lg shadow-sm bg-white text-center ${isPopular ? "border-pink-500" : "border-gray-300"}`}>
      {isPopular && <div className="absolute top-0 left-1/2 transform -translate-x-1/2 bg-pink-500 text-white px-3 py-1 text-xs rounded-b-md">BEST SELLING</div>}
      <h3 className="text-lg font-semibold text-gray-900 mt-6">{title}</h3>
      <p className="text-gray-600">{months} Months</p>
      <p className="text-green-600 font-bold">SAVE {discount}%</p>
      <p className="text-gray-400 line-through">₹{oldPrice}</p>
      <p className="text-2xl font-bold">₹{price}</p>
    </div>
  );
};

export default PricingPlans;
