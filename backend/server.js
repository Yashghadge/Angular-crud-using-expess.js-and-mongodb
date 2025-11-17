const express = require("express");
const cors = require("cors");
const connectDb = require("./config/db");
const employeeRoutes = require("./routes/employee.routes");

const app = express();
app.use(cors());
app.use(express.json());

connectDb();

app.use("/api/employees", employeeRoutes);
app.listen(3000, () => console.log("Server running on port 3000"));