const listing = require("./models/lists");
const reviews = require("./models/reviews");
const Expresserr = require("./utils/Expresserr");

const { reviewschema } = require("./schema");
module.exports.isloggedIn = (req, res, next) => {

    if (!req.isAuthenticated()) {
        req.session.redirectUrl = req.originalUrl;
        console.log(req.session.redirectUrl);
        req.flash("error", "You Must Be Logged In, To Create Listing !");
        return res.redirect("/login");

    }
    next();
}
module.exports.validatereview = (req, res, next) => {
    let { error } = reviewschema.validate(req.body);
    if (error) {
        let errmsg = error.details.map((el) => el.message).join(",");
        throw new Expresserr(400, errmsg);
    } else {
        next();
    }
};

module.exports.saveredirectingUrl = (req, res, next) => {
    if (req.session.redirectUrl) {
        res.locals.redirectUrl = req.session.redirectUrl;
    }
    next();
}

module.exports.isowned = async(req, res, next) => {
    let { id } = req.params;

    const Listing = await listing.findById(id);

    if (!Listing.owner.equals(res.locals.curruser._id)) {

        req.flash("error", "You have no permission to Change");
        return res.redirect(`/lists/${id}`);
    }
    next();
}


module.exports.isreviewOwned = async(req, res, next) => {
    let { id, reviewid } = req.params;

    const review = await reviews.findById(reviewid.trim());

    if (!review.author.equals(res.locals.curruser._id)) {

        req.flash("error", "You have no permission to Change review");
        return res.redirect(`/lists/${id}`);
    }
    next();
}