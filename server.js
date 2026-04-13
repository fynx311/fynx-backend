const express = require("express");
const app = express();

app.use(express.json());

// simple storage
let db = {};

// receive data
app.post("/update", (req, res) => {
    const { username, inventory } = req.body;

    if (!username) {
        return res.json({ error: "missing username" });
    }

    db[username] = {
        inventory: inventory || {},
        updated: Date.now()
    };

    res.json({ ok: true });
});

// get user data
app.get("/user/:name", (req, res) => {
    const user = db[req.params.name];

    if (!user) {
        return res.json({
            status: "offline",
            inventory: {}
        });
    }

    res.json({
        status: "online",
        inventory: user.inventory,
        updated: user.updated
    });
});

// start server (IMPORTANT for Render)
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("Server running on port " + PORT);
});