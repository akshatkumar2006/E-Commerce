const mongoose = require("mongoose");

const connectDB = async () => {
    await mongoose
        .connect(process.env.CONNECTION_STRING)
        .then(() => {
            console.log("Database Connected Successfully");
        })
        .catch((err) => {
            console.log(err);
        });
    // console.log("Database Connected Successfully");
};

module.exports = connectDB;
