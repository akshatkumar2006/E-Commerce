const mongoose = require("mongoose");

const connectDB = async () => {
    await mongoose
        .connect(process.env.CONNECTION_STRING)
        .then((connection) => {
            console.log(
                "Database Connected Successfully"
                // connection.host,
                // connection.name
            );
        })
        .catch((err) => {
            console.log(err);
            process.exit(1);
        });
    // console.log("Database Connected Successfully");
};

module.exports = connectDB;
