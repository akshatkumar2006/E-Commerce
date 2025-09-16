const { productSchema, reviewSchema } = require("./schema");

const validateProduct = (req, res, next) => {
    let { name, price, desc, img } = req.body;
    const { error } = productSchema.validate({ name, price, desc, img });
    if (error) {
        res.render("error", { err: error.details[0].message });
    }
    next();
};

const validateReview = (req, res, next) => {
    const { rating, comment } = req.body;
    const { error } = reviewSchema.validate({ rating, comment });
    if (error) {
        return res.render("error", { err: error.details[0].message });
    }
    next();
};

module.exports = { validateReview, validateProduct };
