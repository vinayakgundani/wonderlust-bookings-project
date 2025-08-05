const express = require("express");

const user = require("../models/user");
const passport = require("passport");

module.exports.renderSignupForm = (req, res) => {
    res.render("users/signup");
}


module.exports.addUser = async(req, res) => {
    try {
        let { username, email, password } = req.body;

        let newuser = new user({
            email,
            username
        });
        const registereduser = await user.register(newuser, password);
        req.login(registereduser, (err) => {
            if (err) {
                return next(err);
            }
            req.flash("alert", `Welcome To WonderLust ${username}!`);
            res.redirect("/lists");
        });
        //login method of passport makes sure that user automatically logs in once registered
    } catch (e) {
        req.flash("error", e.message);
        res.redirect("/signup");
    }
};

module.exports.renderLoginForm = async(req, res) => {
    res.render("users/login");
}

module.exports.loginUser = async(req, res) => {
    req.flash("alert", `Welcome Back To  WonderLust   ${req.body.username} ! `);
    let redurl = res.locals.redirectUrl || "/lists";
    res.redirect(redurl);
}

module.exports.logoutUser = async(req, res) => {
    req.logOut((err) => {
        if (err) {
            return next(err);
        }
        req.flash("alert", "You are Logged Out!");
        res.redirect("/lists");
    })
}