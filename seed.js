const mongoose = require("mongoose");
const Product = require("./models/Product.model");

const products = [
    {
        name: "Wireless Mouse",
        price: 25.99,
        desc: "Ergonomic wireless mouse with adjustable DPI.",
        img: "https://m.media-amazon.com/images/I/41KuRShR97L._AC_UY436_FMwebp_QL65_.jpg",
    },
    {
        name: "Mechanical Keyboard",
        price: 79.99,
        desc: "RGB backlit mechanical keyboard with blue switches.",
        img: "https://m.media-amazon.com/images/I/61cvMO-HeeL._AC_UY436_FMwebp_QL65_.jpg",
    },
    {
        name: "Gaming Headset",
        price: 49.99,
        desc: "Surround sound gaming headset with noise-cancelling mic.",
        img: "https://m.media-amazon.com/images/I/61cq-ssgXSL._AC_UY436_FMwebp_QL65_.jpg",
    },
    {
        name: "USB-C Charger",
        price: 19.99,
        desc: "Fast charging USB-C wall adapter, 20W output.",
        img: "https://m.media-amazon.com/images/I/51c6doURlaL._AC_UY436_FMwebp_QL65_.jpg",
    },
    {
        name: "Webcam",
        price: 39.99,
        desc: "1080p HD webcam with built-in microphone.",
        img: "https://m.media-amazon.com/images/I/51OGPL0XZTL._AC_UY436_FMwebp_QL65_.jpg",
    },
    {
        name: "Laptop Stand",
        price: 29.99,
        desc: "Adjustable aluminum laptop stand for better ergonomics.",
        img: "https://m.media-amazon.com/images/I/51B4emQb6yL._AC_UY436_FMwebp_QL65_.jpg",
    },
    {
        name: "Portable SSD",
        price: 99.99,
        desc: "1TB portable SSD with USB 3.1 connectivity.",
        img: "https://m.media-amazon.com/images/I/71bBCTIvIIL._AC_UY436_FMwebp_QL65_.jpg",
    },
];

const seedDB = async () => {
    await Product.insertMany(products)
        .then(() => {
            console.log("Data seeded successfully");
        })
        .catch((err) => {
            console.log("Error seeding data:", err);
        });
};

module.exports = seedDB;
// To run this seed file, you would typically import and call seedDB() in your main application file (e.g., app.js) after establishing a database connection.
