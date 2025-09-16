const mongoose = require("mongoose");
const Review = require("./Review.model");
const { Schema } = mongoose;

const productSchema = new Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },
        price: {
            type: Number,
            required: true,
            // min: 0,
        },
        desc: {
            type: String,
            trim: true,
        },
        img: {
            type: String,
            trim: true,
            defualt: "",
        },
        reviews: [
            {
                type: Schema.Types.ObjectId,
                ref: "Review",
            },
        ],
    },
    {
        timestamps: true,
    }
);

// middleware jo BTS mongodb operations karwane par use hota hai and iske andar pre nd
// post middleware hote hai which are basically used over the schema and before the model is js class.

productSchema.post("findOneAndDelete", async function (product) {
    if (product.reviews.length > 0) {
        await Review.deleteMany({ _id: { $in: product.reviews } });
    }
});

let Product = mongoose.model("Product", productSchema);

module.exports = Product;
