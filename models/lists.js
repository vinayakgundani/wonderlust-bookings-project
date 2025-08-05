const mongoose = require("mongoose");
const reviews = require("./reviews");
const { string } = require("joi");



// main().then(() => {
//     console.log('connection succesfull mongoose');
// }).catch((err) => {
//     console.log(err);
// });

// async function main() {
//     await mongoose.connect("mongodb://127.0.0.1:27017/Accomodation");

// }


const listing_schema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String
    },
    image: {
        url: String,
        filename: String
    },
    location: {
        type: String
    },
    price: {
        type: Number
    },
    country: {
        type: String
    },
    reviews: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "review",
    }],
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",

    },
    geometry: {
        type: {
            type: String, // Don't do `{ location: { type: String } }`
            enum: ['Point'], // 'location.type' must be 'Point'
            required: true
        },
        coordinates: {
            type: [Number],
            required: true
        }
    }
});




listing_schema.post("findOneAndDelete", async(listing) => {
    if (listing) {
        await reviews.deleteMany({
            _id: { $in: listing.reviews }
        });
    }

});

const listing = new mongoose.model("listing", listing_schema);
module.exports = listing;