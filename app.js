if (process.env.NODE_ENV !== "production") {
    require('dotenv').config();
}

const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const session = require("express-session");
const MongoStore = require('connect-mongo');
const flash = require("connect-flash");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const cookieParser = require("cookie-parser");

const user = require("./models/user");
const listingsRoute = require("./routes/listings");
const reviewsRoute = require("./routes/reviews");
const userRoute = require("./routes/user");

const wrapAsync = require("./utils/wrapasync");
const Expresserr = require("./utils/Expresserr");

const DB_URL = process.env.ATLASDB_URL;
const secret = process.env.SECRET || 'keyboard cat';

// Mongo session store
const store = MongoStore.create({
    mongoUrl: DB_URL,
    crypto: { secret },
    touchAfter: 24 * 3600
});

store.on("error", (err) => {
    console.log("ERROR IN MONGO SESSION STORE", err);
});

const sessionOptions = {
    store,
    secret,
    resave: false,
    saveUninitialized: true,
    cookie: {
        httpOnly: true,
        expires: Date.now() + 7 * 24 * 60 * 60 * 1000,
        maxAge: 7 * 24 * 60 * 60 * 1000
    }
};

// View engine and middleware
app.engine("ejs", ejsMate);
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));
app.use(express.static(path.join(__dirname, "/public")));
app.use(cookieParser());
app.use(session(sessionOptions));
app.use(flash());

// Passport config
app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(user.authenticate()));
passport.serializeUser(user.serializeUser());
passport.deserializeUser(user.deserializeUser());

// ✅ Middleware to make flash & curruser available in all views
app.use((req, res, next) => {
    res.locals.messages = req.flash("alert");
    res.locals.error = req.flash("error");
    res.locals.curruser = req.user;
    next();
});

// Routes
app.use("/", userRoute);
app.use("/lists", listingsRoute);
app.use("/lists/:id/reviews", reviewsRoute);

// Mongoose connection
main().then(() => {
    console.log("Mongoose connected");
}).catch((err) => {
    console.log("DB connection error:", err);
});

async function main() {
    await mongoose.connect(DB_URL);
}

// Error handler
app.use((err, req, res, next) => {
    const status = err.statuscode || 500;
    const message = err.message || "Something went wrong!";
    res.status(status).render("error.ejs", { err });
});

// Server start
app.listen(8080, () => {
    console.log("Listening on port 8080");
});