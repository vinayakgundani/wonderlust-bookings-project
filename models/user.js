const mongoose = require("mongoose");
const passportLocalMongoose = require("passport-local-mongoose");
const schema = mongoose.Schema;

const userschema = new schema({
    email: {
        type: String,
        required: true,
    },

});

userschema.plugin(passportLocalMongoose);

module.exports = mongoose.model("user", userschema);