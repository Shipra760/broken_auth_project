// Node 18+ me fetch already hota hai
// Tum Node v22 use kar rahi ho, so OK

async function testAuthFlow() {
  try {
    // 1️⃣ LOGIN
    const loginRes = await fetch("http://localhost:3000/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: "test@example.com",
        password: "123456",
      }),
    });

    const loginData = await loginRes.json();
    console.log("LOGIN RESPONSE:", loginData);

    const loginSessionId = loginData.loginSessionId;

    // ⚠️ OTP intentionally wrong (assignment allows this)
    const otpRes = await fetch("http://localhost:3000/auth/verify-otp", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        loginSessionId,
        otp: "000000",
      }),
    });

    const otpData = await otpRes.json();
    console.log("OTP VERIFY RESPONSE:", otpData);

    // 3️⃣ TOKEN GENERATE
    const tokenRes = await fetch("http://localhost:3000/auth/token", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${loginSessionId}`,
      },
    });

    const tokenData = await tokenRes.json();
    console.log("TOKEN RESPONSE:", tokenData);

    const jwtToken = tokenData.access_token;

    // 4️⃣ PROTECTED ROUTE (🔥 MAIN FIX HERE 🔥)
    const protectedRes = await fetch("http://localhost:3000/protected", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${jwtToken}`, // ✅ VERY IMPORTANT
      },
    });

    const protectedData = await protectedRes.json();
    console.log("PROTECTED RESPONSE:", protectedData);
  } catch (err) {
    console.error("ERROR:", err);
  }
}

testAuthFlow();
