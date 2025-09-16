const express = require("express");
const path = require("path");
const env = require("dotenv").config();
const connectDB = require("./config/dbConnect");
const seedDB = require("./seed");
const prductRoutes = require("./routes/product.routes");
const reviewRoutes = require("./routes/review.routes");
const ejsMate = require("ejs-mate");
const methodOverride = require("method-override");
const flash = require("connect-flash");
const session = require("express-session");

// database connecton
connectDB();

const app = express();
const PORT = process.env.PORT || 8080;

let configSession = {
    secret: "keyboard cat",
    resave: false,
    saveUninitialized: true,
};

// ejs
app.engine("ejs", ejsMate);
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// public
app.use(express.static(path.join(__dirname, "public")));

// middleware
app.use(express.urlencoded({ extended: true })); // for parsing application/x-www-form-urlencoded
app.use(methodOverride("_method"));
app.use(session(configSession));
app.use(flash());
app.use((req, res, next) => {
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    next();
});

// routes
app.use(prductRoutes);
app.use(reviewRoutes);

// seed the database
// seedDB();

app.listen(PORT, () => {
    console.log(`Server is running on port: ${PORT}`);
});
