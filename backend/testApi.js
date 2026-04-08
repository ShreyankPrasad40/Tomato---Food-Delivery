async function testSupabase() {
    try {
        console.log("Testing Login...");
        const loginRes = await fetch("http://localhost:4000/api/user/login", {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email: "admin@admin.com",
                password: "password123"
            })
        });
        const loginData = await loginRes.json();
        console.log("Login Response:", loginData);

        if (!loginData.success) return;

        console.log("Testing Fetch Foods...");
        const foodRes = await fetch("http://localhost:4000/api/food/list");
        const foodData = await foodRes.json();
        console.log("Food List:", foodData);
    } catch (e) {
        console.error("Error:", e.message);
    }
}
testSupabase();
