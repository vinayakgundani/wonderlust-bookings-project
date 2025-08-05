const mongoose = require("mongoose");

const schema = mongoose.Schema;

// main().then(() => {
//     console.log('connection succesfull mongoose');
// }).catch((err) => {
//     console.log(err);
// });

// async function main() {
//     await mongoose.connect("mongodb://127.0.0.1:27017/Accomodation");

// }

const reviewsschema = new schema({
    content: String,
    rating: {
        type: Number,
        min: 1,
        max: 5,
    },
    createdat: {
        type: Date,
        default: Date.now()
    },
    author: {

        type: schema.Types.ObjectId,
        ref: "user",
    },
});

module.exports = mongoose.model("review", reviewsschema);