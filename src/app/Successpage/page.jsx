'use client';

import { useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';

export default function PaymentSuccessPage() {
  const searchParams = useSearchParams();
  const transactionId = searchParams.get('token'); 
  const TranactionTocken = searchParams.get('PayerID'); 
  const [status, setStatus] = useState('Processing your payment...');
  const router = useRouter();

  useEffect(() => {
    if (!transactionId) {
      setStatus("Missing transaction ID.");
      return;
    }

    let called = false;

    const confirmPayment = async () => {
      if (called) return;
      called = true;

      try {
        const formData = new FormData();
        formData.append('paymentLink', transactionId);
        formData.append('TokenPaypal',TranactionTocken);
        formData.append('status', 'Success');

        const response = await fetch('/api/Transionaction/PaymentSuccess', {
          method: 'POST',
          body: formData,
        });

        const contentType = response.headers.get('content-type');
        const result = contentType?.includes('application/json')
          ? await response.json()
          : { success: false };

        if (response.ok && result.success) {
          setStatus("Payment confirmed! Thank you.");
        } else {
          setStatus("Payment succeeded, but status update failed.");
        }
      } catch (error) {
        console.error("Error confirming payment:", error);
        setStatus("Something went wrong while updating your payment.");
      }
    };

    confirmPayment();

    const timer = setTimeout(() => {
      router.push('/');
    }, 5000);

    return () => clearTimeout(timer); 
  }, [transactionId, router]);

  const handleRedirectNow = () => {
    router.push('/');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-green-50 px-4">
      <div className="bg-white p-8 rounded-xl shadow-lg text-center max-w-md w-full">
        <h1 className="text-3xl font-bold text-green-600 mb-4">🎉 Payment Successful</h1>
        <p className="text-gray-700 mb-4">{status}</p>
        {transactionId && (
          <p className="text-sm text-gray-500 mb-4">Transaction ID: {transactionId}</p>
        )}
        <p className="text-sm text-gray-400 mb-6">Redirecting in 5 seconds...</p>
        <button
          onClick={handleRedirectNow}
          className="bg-green-600 text-white px-4 py-2 rounded-lg shadow hover:bg-green-700 transition"
        >
          Go to Perfect Match Now
        </button>
      </div>
    </div>
  );
}
