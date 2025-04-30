import { createConnection } from "../../../database/sql";
import paypal from '@paypal/checkout-server-sdk';

function withTimeout(promise, ms) {
  const timeout = new Promise((_, reject) =>
    setTimeout(() => reject(new Error("Request timed out")), ms)
  );
  return Promise.race([promise, timeout]);
}

export async function POST(req) {
  try {
    const body = await req.json();
    const { amount, firstname, email, phone, productinfo,RegisterNumber,expireddate,userPaymentStatus,blockedcount,selectcount} = body;
    if (!amount || isNaN(amount) || amount <= 0) {
      return new Response(JSON.stringify({ error: "Invalid amount" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }
    if (!firstname || !email || !phone || !productinfo||!RegisterNumber||!expireddate||!userPaymentStatus||!blockedcount||!selectcount) {
      return new Response(JSON.stringify({ error: "Missing required fields" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }
    const txnid = "TRNMD" + Date.now();

    const clientId ="AY7rlwVEonI3xnf1Dy2mdI2TyRnPyLmybXdeUzGlWwuBFQ89z9K3-_CBuGy0re9Nqb1EZ9hB5corRts4";
    const clientSecret ="EIKeHZf5RrjIaNuGgW_RXKNMtMpr0JsSv0kyj4as6omGLxLHWzxYmcjsZvmZhQZxawRBKN8virgizKwD";

    if (!clientId || !clientSecret) {
      throw new Error("PayPal credentials are missing.");
    }

    const environment = new paypal.core.SandboxEnvironment(clientId, clientSecret);
    const client = new paypal.core.PayPalHttpClient(environment);

    const currencyCode = 'USD'; 
    const request = new paypal.orders.OrdersCreateRequest();
    request.prefer('return=representation');
    request.requestBody({
      intent: 'CAPTURE',
      purchase_units: [{
        amount: {
          currency_code: currencyCode,
          value: amount.toString(),
        },
        description: productinfo,
      }],
      application_context: {
        return_url: 'http://localhost:3000/Successpage',
        cancel_url: 'http://localhost:3000/PaymentDetails',
      },
    });

    const order = await withTimeout(client.execute(request), 60 * 60 * 6000);

    const approvalLink = order.result.links.find(link => link.rel === 'approve')?.href;
    const token = new URL(approvalLink).searchParams.get('token'); 
    console.log("Token:", token);
    
    if (!approvalLink) {
      throw new Error("Failed to find approval URL in PayPal response");
    }

    const db = await createConnection();
    await db.execute(
      `INSERT INTO sampletransaction 
      (txnid, amount, firstname, email, phone, productinfo, status, paymentLink, created_at,RegisterNumber,expireddate,userPaymentStatus,blockedcount,selectcount) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, NOW(),?,?,?,?,?)`,
      [txnid, amount, firstname, email, phone, productinfo, 'Processing', token,RegisterNumber,expireddate,userPaymentStatus,blockedcount,selectcount]
    );

    const response = {
      action: approvalLink,
      txnid,
      amount,
      RegisterNumber,
      firstname,
      email,
      phone,
      blockedcount,
      selectcount,
      productinfo,
      success_url: "http://localhost:3000/Matches",
      failure_url: "http://localhost:3000/Mailbox",
    };

    return new Response(JSON.stringify(response), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });

  } catch (error) {
    console.error("Transaction Error:", error?.message || error);
    return new Response(JSON.stringify({ error: error.message || "Internal Server Error" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
