const fs = require('fs');
const axios = require('axios');
const FormData = require('form-data'); // this is actually a built-in for axios in older days, but wait. Node 18 fetch with native FormData is better.

async function testAdd() {
    try {
        const loginRes = await axios.post("http://localhost:4000/api/user/login", {
            email: "admin@admin.com",
            password: "password123"
        });

        if (!loginRes.data.success) {
            console.log("Login failed");
            return;
        }

        const token = loginRes.data.token;
        console.log("Token:", token);

        fs.writeFileSync("dummy.png", "dummy content");

        // Use Node 18 native fetch with native FormData
        const form = new globalThis.FormData();
        form.append("name", "Test Food");
        form.append("description", "Test Description");
        form.append("price", "12");
        form.append("category", "Salad");

        const blob = new Blob([fs.readFileSync("dummy.png")]);
        form.append("image", blob, "dummy.png");

        const addRes = await fetch("http://localhost:4000/api/food/add", {
            method: 'POST',
            headers: {
                'token': token
            },
            body: form
        });
        const addData = await addRes.json();
        console.log("Add food response:", addData);
        fs.unlinkSync("dummy.png");

    } catch (e) {
        console.error("Error:", e.message);
    }
}
testAdd();
