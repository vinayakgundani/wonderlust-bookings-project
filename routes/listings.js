const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapasync");
const listing = require("../models/lists");
const Expresserr = require("../utils/Expresserr");
const {
    isloggedIn,
    isowned
} = require("../middleware");

const session = require("express-session");
const flash = require("connect-flash");
const { storage } = require("../cloudconfig");
const multer = require('multer');
const upload = multer({ storage }) //this multer uploads all files sent by my form in specified destination here i use storage of cloud
router.use(session({
    secret: 'keyboard cat',
    resave: false,
    saveUninitialized: true,
    cookie: {
        expires: Date.now() + 7 * 24 * 60 * 60 * 1000,
        maxAge: 7 * 24 * 60 * 60 * 1000,
        httpOnly: true,

    }
}));
const { index, renderNewForm, showAllLists, createList, renderEditForm, updateList, deleteList } = require("../controllers/listing");

router.use(flash());

router.get("/", wrapAsync(index));

// router.get("/new", wrapAsync(async(req, res) => {
//     // console.log(req.user); automatically stores user loged in deu to below mwthod if tries without loging in shows undefined
//     if (req.isAuthenticated()) { // isauthentocated is built in method of passport it checks if any user is logged in or not only if yes allows to create new listing
//         res.render("listings/new");
//     } else {
//         req.flash("error", "You Must Be Logged In, To Create Listing !");
//         res.redirect("/login")
//     }
//     //instead of verifying like this manually for all routes like edit and delete we can add this as custome middleware and pass for other routes
// }));

router.get("/new", isloggedIn, wrapAsync(renderNewForm));

router.get("/:id", wrapAsync(showAllLists));

router.post("/", isloggedIn, upload.single("image"), wrapAsync(createList));


router.get("/:id/edit", isloggedIn, isowned, wrapAsync(renderEditForm));

router.put("/:id", isowned, upload.single("image"), wrapAsync(updateList));

router.delete("/:id/delete", isloggedIn, isowned, wrapAsync(deleteList));

module.exports = router;