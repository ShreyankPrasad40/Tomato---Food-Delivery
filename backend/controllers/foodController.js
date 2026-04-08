import { supabase } from "../config/db.js";
import fs from "fs";

// add food items
const addFood = async (req, res) => {
  let image_filename = `${req.file.filename}`;
  try {
    const { data: userData } = await supabase
      .from("users")
      .select("role")
      .eq("id", req.body.userId)
      .single();

    if (userData && userData.role === "admin") {
      const { error } = await supabase.from("foods").insert([
        {
          name: req.body.name,
          description: req.body.description,
          price: req.body.price,
          category: req.body.category,
          image: image_filename,
          is_most_selling: req.body.isMostSelling === 'true' || req.body.isMostSelling === true ? true : false,
        },
      ]);
      if (error) throw error;
      res.json({ success: true, message: "Food Added" });
    } else {
      res.json({ success: false, message: "You are not admin" });
    }
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error" });
  }
};

// all foods
const listFood = async (req, res) => {
  try {
    const { data: foods, error } = await supabase.from("foods").select("*");
    if (error) throw error;

    // map id to _id for frontend compatibility
    const mappedFoods = foods.map(food => ({ ...food, _id: food.id }));
    res.json({ success: true, data: mappedFoods });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error" });
  }
};

// remove food item
const removeFood = async (req, res) => {
  try {
    const { data: userData } = await supabase
      .from("users")
      .select("role")
      .eq("id", req.body.userId)
      .single();

    if (userData && userData.role === "admin") {
      const { data: food } = await supabase
        .from("foods")
        .select("image")
        .eq("id", req.body.id)
        .single();

      if (food) {
        fs.unlink(`uploads/${food.image}`, () => { });
      }

      const { error } = await supabase.from("foods").delete().eq("id", req.body.id);
      if (error) throw error;

      res.json({ success: true, message: "Food Removed" });
    } else {
      res.json({ success: false, message: "You are not admin" });
    }
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error" });
  }
};

// update food item
const updateFood = async (req, res) => {
  try {
    const { data: userData } = await supabase
      .from("users")
      .select("role")
      .eq("id", req.body.userId)
      .single();

    if (userData && userData.role === "admin") {
      let updateData = {
        name: req.body.name,
        description: req.body.description,
        price: req.body.price,
        category: req.body.category,
        is_most_selling: req.body.isMostSelling === 'true' || req.body.isMostSelling === true ? true : false,
      };

      if (req.file) {
        // delete old image
        const { data: food } = await supabase
          .from("foods")
          .select("image")
          .eq("id", req.body.id)
          .single();

        if (food && food.image) {
          fs.unlink(`uploads/${food.image}`, () => { });
        }
        updateData.image = `${req.file.filename}`;
      }

      const { error } = await supabase
        .from("foods")
        .update(updateData)
        .eq("id", req.body.id);

      if (error) throw error;
      res.json({ success: true, message: "Food Updated" });
    } else {
      res.json({ success: false, message: "You are not admin" });
    }
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error" });
  }
};

// toggle most selling status
const toggleMostSelling = async (req, res) => {
  try {
    const { data: userData } = await supabase
      .from("users")
      .select("role")
      .eq("id", req.body.userId)
      .single();

    if (userData && userData.role === "admin") {
      const { data: food, error: foodError } = await supabase
        .from("foods")
        .select("is_most_selling")
        .eq("id", req.body.id)
        .single();

      if (foodError || !food) {
        console.log("Food Query Error:", foodError);
        return res.json({ success: false, message: foodError ? foodError.message : "Food not found" });
      }

      const { error: updateError } = await supabase
        .from("foods")
        .update({ is_most_selling: !food.is_most_selling })
        .eq("id", req.body.id);

      if (updateError) throw updateError;
      res.json({ success: true, message: "Status Updated" });
    } else {
      res.json({ success: false, message: "You are not admin" });
    }
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error" });
  }
};

export { addFood, listFood, removeFood, updateFood, toggleMostSelling };
