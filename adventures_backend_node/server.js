const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const userRoutes = require("./routes/user_routes"); 
 
const app = express();

app.use(express.json())
app.use(cors({ origin: "http://localhost:3000",credentials: true }));

mongoose.connect("mongodb://127.0.0.1:27017/adventuredb", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => console.log(" MongoDB Connected"))
.catch((err) => console.log(" MongoDB Connection Error:", err));

app.use("/api/users", userRoutes); 

app.get("/", (req, res) => {
    res.send("API is running...");
});

const PORT = 5000;
app.listen(PORT, () => console.log(` Server running on port ${PORT}`));
