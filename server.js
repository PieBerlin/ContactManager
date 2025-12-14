/*const express = require("express");
const dotenv = require("dotenv").config();
const app = express();

const port = process.env.PORT || 5000;

app.use(express.json);
app.use("/api/contacts", require("./routes/contactRoutes"));

//Displaying which port the server is running on
app.listen(port, () => {
  console.log(`Server is running on port ${port}...`);
});
*/
const express = require("express");
const errorHandler = require("./middleware/errorHandler");
const connectDb=require("./config/dbConnection");
const dotenv = require("dotenv").config();

connectDb();
const app = express();

const port = process.env.PORT || 5000;

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use("/api/contacts", require("./routes/contactRoutes"));
app.use("/api/users", require("./routes/userRoutes"));
app.use(errorHandler);

//Displaying which port the server is running on
app.listen(port, () => {
  console.log(`Server is running on port ${port}...`);
});
