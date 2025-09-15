const express = require("express");
const Product = require("../models/Product.model");
const Review = require("../models/Review.model");
const router = express.Router(); // mini instance of express

// read all products
router.get("/products", async (req, res) => {
    const products = await Product.find({});
    res.render("products/index", { products });
});

// create new product
router.get("/product/new", (req, res) => {
    res.render("products/new");
});

// actually create the product
router.post("/products", async (req, res) => {
    const { name, price, img, desc } = req.body;
    await Product.create({ name, price, img, desc });
    res.redirect("/products");
});

// show particular product
router.get("/product/:id", async (req, res) => {
    let product = await Product.findById(req.params.id).populate("reviews");
    res.render("products/show", { product });
});

// edit a product
router.get("/product/:id/edit", async (req, res) => {
    let product = await Product.findById(req.params.id);
    res.render("products/edit", { product });
});

// actually update the product
router.patch("/product/:id", async (req, res) => {
    const { id } = req.params;
    const product = await Product.findByIdAndUpdate(id, req.body);
    res.redirect(`/product/${id}`);
});

// deleting the product
router.delete("/product/:id", async (req, res) => {
    const { id } = req.params;
    // const product = await Product.findById(id);
    // for (let reviewID of product.reviews) {
    //     await Review.findByIdAndDelete(reviewID);
    // }
    await Product.findByIdAndDelete(id);
    res.redirect(`/products`);
});

module.exports = router;
