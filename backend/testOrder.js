import { supabase } from "./config/db.js";

async function testOrder() {
  try {
    const { data: userData } = await supabase.from("users").select("id").limit(1);
    const userId = userData[0].id;

    const { data: newOrder, error: orderError } = await supabase
      .from("orders")
      .insert([
        {
          userId: userId,
          items: [{ name: "Burger", price: 10, quantity: 1 }],
          amount: 15,
          address: { street: "123 Main St", city: "NYC" },
        },
      ])
      .select()
      .single();

    if (orderError) {
      console.log("Order Error:", JSON.stringify(orderError, null, 2));
    } else {
      console.log("Order Success:", JSON.stringify(newOrder));
    }
  } catch (err) {
    console.error("Exception:", err);
  }
}

testOrder();
