const fs = require('fs');

async function testAdd() {
    try {
        const loginRes = await fetch("http://localhost:4000/api/user/login", {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email: "admin@admin.com",
                password: "password123"
            })
        });
        const loginData = await loginRes.json();

        if (!loginData.success) {
            console.log("Login failed");
            return;
        }

        const token = loginData.token;
        console.log("Token:", token);

        // create a dummy file for the upload
        fs.writeFileSync("dummy.png", "dummy content");

        const FormData = require('form-data');
        const form = new FormData();
        form.append("name", "Test Food");
        form.append("description", "Test Description");
        form.append("price", "12");
        form.append("category", "Salad");
        form.append("image", fs.createReadStream("dummy.png"));

        const addRes = await fetch("http://localhost:4000/api/food/add", {
            method: 'POST',
            headers: {
                ...form.getHeaders(),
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
