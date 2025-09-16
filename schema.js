// Schema for Server Side Valiation
const Joi = require("joi");

const productSchema = Joi.object({
    name: Joi.string().required().trim(),
    price: Joi.number().min(0).required(),
    desc: Joi.string().trim().required(),
    img: Joi.string().trim().required(),
});

const reviewSchema = Joi.object({
    rating: Joi.string().min(0).max(5).required(),
    comment: Joi.string().required(),
});

module.exports = { productSchema, reviewSchema };
