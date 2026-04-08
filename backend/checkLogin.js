import { createClient } from '@supabase/supabase-js';
import bcrypt from 'bcrypt';
import 'dotenv/config';
import jwt from 'jsonwebtoken';

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_ANON_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

async function check() {
    const { data: user, error } = await supabase
        .from("users")
        .select("*")
        .eq("email", "admin@admin.com")
        .single();

    console.log("Error:", error);
    console.log("User:", user);
    if (!user) return;

    console.log("Stored Password:", user.password);
    const isMatch = await bcrypt.compare("password123", user.password);
    console.log("Password match:", isMatch);

    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET);
    console.log("Test generic token creation:", token);
}
check();
