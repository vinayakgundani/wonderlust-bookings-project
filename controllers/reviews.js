const Expresserr = require("../utils/Expresserr");
const listing = require("../models/lists");
const Review = require("../models/reviews"); // ✅ Capitalized and singular


module.exports.addReview = async(req, res) => {

    let { id } = req.params;
    const list = await listing.findById(id);
    const newreview = new Review({
        content: req.body.review.content,
        rating: req.body.review.rating,
        author: res.locals.curruser._id // assuming you're storing user in locals
    });

    list.reviews.push(newreview);
    await newreview.save();
    await list.save();
    req.flash("alert", "New Review Added");
    res.redirect(`/lists/${id}`);
}

module.exports.deleteReview = async(req, res) => {

    const { id, reviewid } = req.params;
    await listing.findByIdAndUpdate(id, { $pull: { reviews: reviewid } });
    await Review.findByIdAndDelete(reviewid);
    req.flash("alert", "Review Removed");
    res.redirect(`/lists/${id}`);

}