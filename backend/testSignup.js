import { supabase } from "./config/db.js";

async function testSignup() {
  const email = "testsignup" + Date.now() + "@test.com";
  console.log("Testing Signup with", email);
  try {
    const { data, error } = await supabase
      .from("users")
      .insert([
        {
          name: "Test User",
          email: email,
          password: "password123",
          cartData: {}
        },
      ])
      .select()
      .single();

    console.log("Signup Response:", data);
    if (error) {
      console.log("Signup Error:", error);
    }
  } catch (err) {
    console.error("Exception:", err);
  }
}

testSignup();
