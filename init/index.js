const mongoose = require("mongoose");
const initdata = require("./data");
const listing = require("../models/lists");


async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/Accomodation");

}
main().then(() => {
    console.log('connection succesfull mongoose');
}).catch((err) => {
    console.log(err);
});

async function initiate() {
    await listing.deleteMany({});

    initdata.data = initdata.data.map((obj) => ({...obj, owner: "688343104f432ae957d334fb" }));

    await listing.insertMany(initdata.data);
    console.log("data loaded");

};

initiate();