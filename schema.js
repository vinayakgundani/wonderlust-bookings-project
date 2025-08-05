const joi = require("joi");


module.exports.reviewschema = joi.object({
    review: joi.object({
        rating: joi.number().required().min(1).max(5),
        content: joi.string().required()
    }).required(),
})