const listing = require("../models/lists");
const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding');
const mapToken = process.env.MAP_TOKEN;
const geocodingClient = mbxGeocoding({ accessToken: mapToken });
const {
    isloggedIn,
    isowned
} = require("../middleware");

module.exports.index = async(req, res) => {

    const alllistings = await listing.find();

    res.render("listings/index", { alllistings });


}


module.exports.renderNewForm = async(req, res) => {
    res.render("listings/new");

}

module.exports.showAllLists = async(req, res, next) => {
    let { id } = req.params;
    const list = await listing.findById(id)
        .populate({
            path: "reviews",
            populate: {
                path: "author"
            }
        })
        .populate("owner");


    console.log(list.location);
    if (!list) {
        req.flash("error", "List You Are Looking for is Not Found!");
        res.redirect("/");
    } else {
        res.render("listings/show", { list, currser: res.locals.curruser });
    }


}

module.exports.createList = async(req, res, next) => {
    let url = req.file.path;
    let filename = req.file.filename;

    let response = await geocodingClient.forwardGeocode({
            query: req.body.location,
            limit: 1
        })
        .send()

    // let { title, image, description, location, price, country, } = req.body;
    // let owner = req.user._id;
    // let
    // await listing.insertOne({ title, image, description, location, price, country, owner });

    const newlisting = new listing(req.body);
    newlisting.owner = req.user._id;
    newlisting.image = { url, filename }
    newlisting.geometry = response.body.features[0].geometry
    await newlisting.save();


    req.flash("alert", "New list created");
    res.redirect("/lists");

}

module.exports.renderEditForm = async(req, res) => {

    let { id } = req.params;
    const list = await listing.findById(id);
    if (!list) {
        req.flash("error", "List You Are Looking To Update is Not Found!");
        res.redirect("/lists");
    }
    let originalimage = list.image.url;
    originalimage = originalimage.replace("/upload", "/upload/w_250");

    res.render("listings/edit", { list, originalimage });


}


module.exports.updateList = async(req, res, next) => {
    let { id } = req.params;

    const updatedData = {...req.body };
    console.log(updatedData);
    // If new image uploaded, update image field
    if (typeof req.file != "undefined") {
        updatedData.image = {
            url: req.file.path,
            filename: req.file.filename
        };
    }
    if (req.body.location) {
        let geoData = await geocodingClient.forwardGeocode({
            query: req.body.location,
            limit: 1
        }).send();
        updatedData.geometry = geoData.body.features[0].geometry;
    }

    await listing.findByIdAndUpdate(id, updatedData);
    req.flash("alert", "List Updated");
    res.redirect(`/lists/${id}`);
};



module.exports.deleteList = async(req, res) => {

    let { id } = req.params;
    const list = await listing.findByIdAndDelete(id);
    req.flash("alert", "List Deleted");
    res.redirect("/lists");

}