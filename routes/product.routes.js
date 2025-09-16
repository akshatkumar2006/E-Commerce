const express = require("express");
const Product = require("../models/Product.model");
const Review = require("../models/Review.model");
const router = express.Router(); // mini instance of express
const { validateProduct } = require("../middleware");

// read all products
router.get("/products", async (req, res) => {
    try {
        const products = await Product.find({});
        res.render("products/index", { products });
    } catch (error) {
        res.status(500).render("error", { err: error.message });
    }
});

// create new product
router.get("/product/new", (req, res) => {
    try {
        res.render("products/new");
    } catch (error) {
        res.status(500).render("error", { err: error.message });
    }
});

// actually create the product
router.post("/products", validateProduct, async (req, res) => {
    try {
        const { name, price, img, desc } = req.body;
        await Product.create({ name, price, img, desc });
        req.flash("success", "Product added successfully");
        res.redirect("/products");
    } catch (error) {
        res.status(500).render("error", { err: error.message });
    }
});

// show particular product
router.get("/product/:id", async (req, res) => {
    try {
        let product = await Product.findById(req.params.id).populate("reviews");
        res.render("products/show", {
            product,
            msg: req.flash("msg"),
        });
    } catch (error) {
        res.status(500).render("error", { err: error.message });
    }
});

// edit a product
router.get("/product/:id/edit", async (req, res) => {
    try {
        let product = await Product.findById(req.params.id);
        res.render("products/edit", { product });
    } catch (error) {
        res.status(500).render("error", { err: error.message });
    }
});

// actually update the product
router.patch("/product/:id", validateProduct, async (req, res) => {
    try {
        const { id } = req.params;
        const product = await Product.findByIdAndUpdate(id, req.body);
        req.flash("success", "Product edited successfully");
        res.redirect(`/product/${id}`);
    } catch (error) {
        res.status(500).render("error", { err: error.message });
    }
});

// deleting the product
router.delete("/product/:id", async (req, res) => {
    try {
        const { id } = req.params;
        // const product = await Product.findById(id);
        // for (let reviewID of product.reviews) {
        //     await Review.findByIdAndDelete(reviewID);
        // }
        await Product.findByIdAndDelete(id);
        req.flash("success", "Product deleted successfully");
        res.redirect(`/products`);
    } catch (error) {
        res.status(500).render("error", { err: error.message });
    }
});

module.exports = router;
