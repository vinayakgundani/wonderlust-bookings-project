const express = require("express");
const router = express.Router({ mergeParams: true }); //inorder to ensure id are correcrly passed otherwise give error 
const {
    isloggedIn,
    isreviewOwned,
    validatereview
} = require("../middleware");
const wrapAsync = require("../utils/wrapasync");
const listing = require("../models/lists");
const Expresserr = require("../utils/Expresserr");

const Review = require("../models/reviews"); // ✅ Capitalized and singular
const { reviewschema } = require("../schema");
const { addReview, deleteReview } = require("../controllers/reviews");

router.post("/", isloggedIn, validatereview, wrapAsync(addReview));

router.delete("/:reviewid", isloggedIn, isreviewOwned, wrapAsync(deleteReview));

module.exports = router;