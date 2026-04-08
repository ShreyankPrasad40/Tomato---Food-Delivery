import { supabase } from "../config/db.js";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// placing user order for frontend
const placeOrder = async (req, res) => {
  const frontend_url = "http://localhost:5173";
  try {
    const { data: newOrder, error: orderError } = await supabase
      .from("orders")
      .insert([
        {
          userId: req.body.userId,
          items: req.body.items,
          amount: req.body.amount,
          address: req.body.address,
        },
      ])
      .select()
      .single();

    if (orderError) throw orderError;

    const { error: clearCartError } = await supabase
      .from("users")
      .update({ cartData: {} })
      .eq("id", req.body.userId);

    if (clearCartError) throw clearCartError;

    const line_items = req.body.items.map((item) => ({
      price_data: {
        currency: "inr",
        product_data: {
          name: item.name,
        },
        unit_amount: item.price * 100,
      },
      quantity: item.quantity,
    }));

    line_items.push({
      price_data: {
        currency: "inr",
        product_data: {
          name: "Delivery Charges",
        },
        unit_amount: 2 * 100,
      },
      quantity: 1,
    });

    const session = await stripe.checkout.sessions.create({
      line_items: line_items,
      mode: "payment",
      success_url: `${frontend_url}/verify?success=true&orderId=${newOrder.id}`,
      cancel_url: `${frontend_url}/verify?success=false&orderId=${newOrder.id}`,
    });

    res.json({ success: true, session_url: session.url });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error" });
  }
};

const verifyOrder = async (req, res) => {
  const { orderId, success } = req.body;
  try {
    if (success == "true") {
      const { error } = await supabase
        .from("orders")
        .update({ payment: true })
        .eq("id", orderId);

      if (error) throw error;
      res.json({ success: true, message: "Paid" });
    } else {
      const { error } = await supabase
        .from("orders")
        .delete()
        .eq("id", orderId);

      if (error) throw error;
      res.json({ success: false, message: "Not Paid" });
    }
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error" });
  }
};

// user orders for frontend
const userOrders = async (req, res) => {
  try {
    const { data: orders, error } = await supabase
      .from("orders")
      .select("*")
      .eq("userId", req.body.userId);

    if (error) throw error;
    res.json({ success: true, data: orders });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error" });
  }
};

// Listing orders for admin pannel
const listOrders = async (req, res) => {
  try {
    const { data: userData } = await supabase
      .from("users")
      .select("role")
      .eq("id", req.body.userId)
      .single();

    if (userData && userData.role === "admin") {
      const { data: orders, error } = await supabase.from("orders").select("*");
      if (error) throw error;

      const mappedOrders = orders.map(order => ({ ...order, _id: order.id }));
      res.json({ success: true, data: mappedOrders });
    } else {
      res.json({ success: false, message: "You are not admin" });
    }
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error" });
  }
};

// api for updating status
const updateStatus = async (req, res) => {
  try {
    const { data: userData } = await supabase
      .from("users")
      .select("role")
      .eq("id", req.body.userId)
      .single();

    if (userData && userData.role === "admin") {
      const { error } = await supabase
        .from("orders")
        .update({ status: req.body.status })
        .eq("id", req.body.orderId);

      if (error) throw error;
      res.json({ success: true, message: "Status Updated Successfully" });
    } else {
      res.json({ success: false, message: "You are not an admin" });
    }
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error" });
  }
};

export { placeOrder, verifyOrder, userOrders, listOrders, updateStatus };
