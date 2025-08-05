const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapasync");
const user = require("../models/user");
const passport = require("passport");
const { saveredirectingUrl } = require("../middleware");
const { renderSignupForm, addUser, renderLoginForm, loginUser, logoutUser } = require("../controllers/user")

router.use(express.urlencoded({ extended: true }));

router.get("/signup", renderSignupForm);

router.post("/signup", wrapAsync(addUser));

router.get("/login", wrapAsync(renderLoginForm));


router.post("/login", saveredirectingUrl, passport.authenticate("local", {
    failureRedirect: "/login",
    failureFlash: true
}), loginUser);

router.get("/logout", logoutUser);

module.exports = router;