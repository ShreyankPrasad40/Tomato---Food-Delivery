import { supabase } from "../config/db.js";

// add items to user cart
const addToCart = async (req, res) => {
  try {
    const { data: userData, error: fetchError } = await supabase
      .from("users")
      .select("cartData")
      .eq("id", req.body.userId)
      .single();

    if (fetchError) throw fetchError;

    let cartData = userData.cartData || {};
    if (!cartData[req.body.itemId]) {
      cartData[req.body.itemId] = 1;
    } else {
      cartData[req.body.itemId] += 1;
    }

    const { error: updateError } = await supabase
      .from("users")
      .update({ cartData })
      .eq("id", req.body.userId);

    if (updateError) throw updateError;

    res.json({ success: true, message: "Added to Cart" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error" });
  }
};

// remove from cart
const removeFromCart = async (req, res) => {
  try {
    const { data: userData, error: fetchError } = await supabase
      .from("users")
      .select("cartData")
      .eq("id", req.body.userId)
      .single();

    if (fetchError) throw fetchError;

    let cartData = userData.cartData || {};
    if (cartData[req.body.itemId] > 1) {
      cartData[req.body.itemId] -= 1;
    } else {
      delete cartData[req.body.itemId];
    }

    const { error: updateError } = await supabase
      .from("users")
      .update({ cartData })
      .eq("id", req.body.userId);

    if (updateError) throw updateError;

    res.json({ success: true, message: "Removed from Cart" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error" });
  }
};

// fetch user cart data
const getCart = async (req, res) => {
  try {
    const { data: userData, error: fetchError } = await supabase
      .from("users")
      .select("cartData")
      .eq("id", req.body.userId)
      .single();

    if (fetchError) throw fetchError;

    let cartData = userData.cartData || {};
    res.json({ success: true, cartData: cartData });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error" });
  }
};

export { addToCart, removeFromCart, getCart };
